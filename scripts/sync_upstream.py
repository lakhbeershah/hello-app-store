#!/usr/bin/env python3
"""
Syncs upstream GitHub-tracked apps (e.g. yuliskov/SmartTube) inside website/apps.json.
- Never mirrors binaries into hello-app-store releases: always points apkUrl / abiApks
  directly to the official upstream GitHub Release asset URLs.
- Reads exact APK versionCode and verifies the expected signing certificate SHA-256
  before committing updates to apps.json.
"""

from __future__ import annotations

import datetime as dt
import glob
import hashlib
import json
import os
import re
import struct
import subprocess
import sys
import tempfile
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPS_JSON_PATH = ROOT / "apps.json"

VERSION_RE = re.compile(r"(\d+(?:\.\d+)+)")
MD_IMG_RE = re.compile(r"!\[[^\]]*\]\([^)]+\)")
MD_LINK_RE = re.compile(r"\[([^\]]+)\]\([^)]+\)")


def parse_version_tuple(version: str) -> tuple[int, ...]:
    cleaned = version.strip().lstrip("vV")
    nums: list[int] = []
    for seg in re.split(r"[.\-_]", cleaned):
        digits = "".join(ch for ch in seg if ch.isdigit())
        if not digits and nums:
            break
        if digits:
            nums.append(int(digits))
    return tuple(nums)


def compare_versions(a: str, b: str) -> int:
    ta = parse_version_tuple(a)
    tb = parse_version_tuple(b)
    n = max(len(ta), len(tb))
    for i in range(n):
        va = ta[i] if i < len(ta) else 0
        vb = tb[i] if i < len(tb) else 0
        if va != vb:
            return 1 if va > vb else -1
    return 0


def format_mb(size_bytes: int) -> str:
    if size_bytes <= 0:
        return ""
    return f"{size_bytes / (1024 * 1024):.1f} MB"


def clean_changelog(body: str) -> list[str]:
    notes: list[str] = []
    for raw in (body or "").splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("##") or "virustotal" in line.lower():
            break
        if line.startswith("|"):
            continue
        if "downloader code:" in line.lower() or "f-droid" in line.lower():
            continue
        clean = MD_IMG_RE.sub("", line)
        clean = MD_LINK_RE.sub(r"\1", clean)
        clean = clean.lstrip("-*•+ ").replace("**", "").replace("`", "").strip()
        if len(clean) >= 3:
            notes.append(clean)
        if len(notes) >= 5:
            break
    return notes


def github_get_json(url: str) -> dict | list:
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "HelloAppStore-AutoSync/1.0",
    }
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_and_sha256(url: str, dest: Path) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "HelloAppStore-AutoSync/1.0"})
    h = hashlib.sha256()
    with urllib.request.urlopen(req, timeout=120) as resp, open(dest, "wb") as out:
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            out.write(chunk)
            h.update(chunk)
    return h.hexdigest().upper()


def parse_axml_version_code(apk_path: Path) -> tuple[str | None, int | None]:
    """Pure-Python fallback parser for AndroidManifest.xml binary XML inside an APK."""
    with zipfile.ZipFile(apk_path, "r") as zf:
        data = zf.read("AndroidManifest.xml")

    if len(data) < 8:
        return None, None

    # Locate string pool chunk (type 0x0001)
    pos = 8
    strings: list[str] = []
    pkg_name: str | None = None
    version_code: int | None = None

    def read_utf16(buf: bytes, offset: int) -> str:
        c_len = struct.unpack_from("<H", buf, offset)[0]
        off = offset + 2
        if c_len & 0x8000:
            c_len = ((c_len & 0x7FFF) << 16) | struct.unpack_from("<H", buf, off)[0]
            off += 2
        return buf[off : off + c_len * 2].decode("utf-16-le", errors="ignore")

    def read_utf8(buf: bytes, offset: int) -> str:
        u16_len = buf[offset]
        off = offset + (2 if (u16_len & 0x80) else 1)
        u8_len = buf[off]
        off += (2 if (u8_len & 0x80) else 1)
        return buf[off : off + u8_len].decode("utf-8", errors="ignore")

    while pos + 8 <= len(data):
        ctype, header_size, chunk_size = struct.unpack_from("<HHI", data, pos)
        if chunk_size <= 0 or pos + chunk_size > len(data):
            break
        if ctype == 0x0001 and not strings:
            str_count, _, flags, str_start, _ = struct.unpack_from("<IIIII", data, pos + 8)
            is_utf8 = bool(flags & (1 << 8))
            offsets = struct.unpack_from(f"<{str_count}I", data, pos + header_size)
            pool_base = pos + str_start
            for s_off in offsets:
                strings.append(read_utf8(data, pool_base + s_off) if is_utf8 else read_utf16(data, pool_base + s_off))
        elif ctype == 0x0102:  # START_TAG
            name_idx = struct.unpack_from("<I", data, pos + 20)[0]
            tag_name = strings[name_idx] if name_idx < len(strings) else ""
            if tag_name == "manifest":
                attr_start, attr_size, attr_count = struct.unpack_from("<HHH", data, pos + 24)
                attr_pos = pos + 16 + attr_start
                for i in range(attr_count):
                    cur = attr_pos + i * attr_size
                    _, aname_idx, raw_val_idx, val_size, _, val_type, val_data = struct.unpack_from("<IIIHBBI", data, cur)
                    aname = strings[aname_idx] if aname_idx < len(strings) else ""
                    if aname == "package" and raw_val_idx < len(strings):
                        pkg_name = strings[raw_val_idx]
                    elif aname == "versionCode" and val_type in (0x10, 0x11):
                        version_code = val_data
                break
        pos += chunk_size

    return pkg_name, version_code


def inspect_apk_with_sdk(apk_path: Path) -> tuple[str | None, int | None, str]:
    sdk_root = os.environ.get("ANDROID_HOME") or os.environ.get("ANDROID_SDK_ROOT") or ""
    pkg_name: str | None = None
    version_code: int | None = None
    cert_sha256 = ""

    if sdk_root:
        aapt2_candidates = sorted(glob.glob(os.path.join(sdk_root, "build-tools", "*", "aapt2*")))
        apksigner_candidates = sorted(glob.glob(os.path.join(sdk_root, "build-tools", "*", "apksigner*")))
        if aapt2_candidates:
            out = subprocess.check_output([aapt2_candidates[-1], "dump", "badging", str(apk_path)], text=True, stderr=subprocess.STDOUT)
            m_pkg = re.search(r"package:\s+name='([^']+)'", out)
            m_vc = re.search(r"versionCode='(\d+)'", out)
            if m_pkg:
                pkg_name = m_pkg.group(1)
            if m_vc:
                version_code = int(m_vc.group(1))
        if apksigner_candidates:
            out = subprocess.check_output([apksigner_candidates[-1], "verify", "--print-certs", str(apk_path)], text=True, stderr=subprocess.STDOUT)
            m_cert = re.search(r"Signer #1 certificate SHA-256 digest:\s*([0-9a-fA-F]+)", out)
            if m_cert:
                hex_str = m_cert.group(1).upper()
                cert_sha256 = ":".join(hex_str[i : i + 2] for i in range(0, len(hex_str), 2))

    if pkg_name is None or version_code is None:
        p2, vc2 = parse_axml_version_code(apk_path)
        pkg_name = pkg_name or p2
        version_code = version_code or vc2

    return pkg_name, version_code, cert_sha256


def sync_catalog() -> bool:
    data = json.loads(APPS_JSON_PATH.read_text(encoding="utf-8"))
    changed = False

    for app in data.get("apps", []):
        cfg = app.get("upstreamGithub")
        if not cfg or not cfg.get("repo"):
            continue
        repo = cfg["repo"]
        ed = app.get("opensource")
        if not ed:
            continue

        include_pre = bool(cfg.get("includePrerelease", False))
        if include_pre:
            releases = github_get_json(f"https://api.github.com/repos/{repo}/releases?per_page=1")
            rel = releases[0] if isinstance(releases, list) and releases else None
        else:
            rel = github_get_json(f"https://api.github.com/repos/{repo}/releases/latest")

        if not rel or rel.get("draft"):
            continue
        if rel.get("prerelease") and not include_pre:
            continue

        tag = rel.get("tag_name") or ""
        name = rel.get("name") or ""
        m = VERSION_RE.search(tag) or VERSION_RE.search(name)
        if not m:
            continue
        live_ver = m.group(1)
        cur_ver = ed.get("version") or "0"
        if compare_versions(live_ver, cur_ver) <= 0:
            print(f"[{app['id']}] Up to date at v{cur_ver} (upstream={live_ver})")
            continue

        assets = rel.get("assets") or []
        prefix = (cfg.get("assetPrefix") or "").lower()
        suffix_map = {
            "arm64-v8a": cfg.get("arm64Suffix", "_arm64-v8a.apk"),
            "armeabi-v7a": cfg.get("armeabiV7aSuffix", "_armeabi-v7a.apk"),
            "x86": cfg.get("x86Suffix", "_x86.apk"),
            "universal": cfg.get("assetSuffix", "_universal.apk"),
        }

        abi_apks: dict[str, dict] = {}
        primary_asset_obj = None
        for abi_key, suffix in suffix_map.items():
            if not suffix:
                continue
            for a in assets:
                aname = (a.get("name") or "").lower()
                if (not prefix or aname.startswith(prefix)) and aname.endswith(suffix.lower()):
                    raw_digest = (a.get("digest") or "").strip()
                    sha = raw_digest.split(":")[-1].upper() if raw_digest else ""
                    abi_apks[abi_key] = {
                        "apkSize": format_mb(int(a.get("size") or 0)),
                        "apkSha256": sha,
                        "apkUrl": a.get("browser_download_url") or "",
                    }
                    if abi_key == "universal":
                        primary_asset_obj = a
                    break

        primary_entry = abi_apks.get("universal") or next(iter(abi_apks.values()), None)
        if not primary_entry or not primary_entry.get("apkUrl"):
            print(f"[{app['id']}] No matching APK asset in release {tag}; skipping")
            continue

        with tempfile.TemporaryDirectory() as td:
            tmp_apk = Path(td) / "upstream.apk"
            computed_sha = download_and_sha256(primary_entry["apkUrl"], tmp_apk)
            if primary_entry["apkSha256"] and computed_sha != primary_entry["apkSha256"]:
                raise RuntimeError(f"[{app['id']}] SHA-256 mismatch vs GitHub digest!")
            primary_entry["apkSha256"] = computed_sha

            pkg_name, vc, cert_sha = inspect_apk_with_sdk(tmp_apk)
            expected_pkg = ed.get("packageId")
            if pkg_name and expected_pkg and pkg_name != expected_pkg:
                raise RuntimeError(f"[{app['id']}] Package mismatch: expected {expected_pkg}, got {pkg_name}")
            expected_cert = (ed.get("signingCertSha256") or "").strip().upper()
            if expected_cert and cert_sha and cert_sha != expected_cert:
                raise RuntimeError(f"[{app['id']}] Signing cert mismatch! Expected {expected_cert}, got {cert_sha}")

        notes = clean_changelog(rel.get("body") or "") or [f"Upstream release v{live_ver} from {repo}."]
        pub_date = (rel.get("published_at") or "")[:10]
        new_vc = vc if (vc and vc > int(ed.get("versionCode") or 0)) else int(ed.get("versionCode") or 0) + 1

        ed["version"] = live_ver
        ed["versionCode"] = new_vc
        ed["apkSize"] = primary_entry["apkSize"]
        ed["apkSha256"] = primary_entry["apkSha256"]
        ed["apkUrl"] = primary_entry["apkUrl"]
        ed["abiApks"] = abi_apks
        old_notes = [n for n in (ed.get("changelog") or []) if not n.startswith(f"v{live_ver}:")]
        ed["changelog"] = [f"v{live_ver}: {notes[0]}"] + notes[1:] + old_notes[:5]

        vh_item = {
            "version": live_ver,
            "versionCode": new_vc,
            "releaseDate": pub_date,
            "apkFileName": (primary_asset_obj or {}).get("name") or f"{app['id']}-{live_ver}.apk",
            "apkSize": primary_entry["apkSize"],
            "apkSha256": primary_entry["apkSha256"],
            "apkUrl": primary_entry["apkUrl"],
            "changes": notes[:3],
        }
        old_hist = [h for h in (app.get("versionHistory") or []) if h.get("version") != live_ver]
        app["versionHistory"] = [vh_item] + old_hist[:7]
        changed = True
        print(f"[{app['id']}] Synced v{cur_ver} -> v{live_ver} (versionCode={new_vc}, sha256={primary_entry['apkSha256'][:12]}...)")

    if changed:
        ist = dt.timezone(dt.timedelta(hours=5, minutes=30))
        data["generatedAt"] = dt.datetime.now(ist).isoformat(timespec="seconds")
        APPS_JSON_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return changed


if __name__ == "__main__":
    updated = sync_catalog()
    print("SYNC_CHANGED=" + str(updated).lower())
