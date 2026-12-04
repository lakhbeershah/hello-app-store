# OM — Om App Store

An open-source, app-shell Android & Android TV App Store built and curated by **Lanbir Shah** (Data Engineer & Indie App Developer, New Delhi, India).

Inspired by clean open-source distribution hubs like ReVanced, **OM App Store** hosts direct, signed `.apk` releases with SHA-256 checksums, version changelogs, and zero ads or bloat.

## Live Storefront
- Hosted on GitHub Pages: `https://lakhbeershah.github.io/om-app-store/`

## Currently Deployed Apps
| App | Package ID | Version | Size | Notes |
|---|---|---|---|---|
| **Om Launcher** | `com.om.tvlauncher` | `3.0` | 36.8 MB | Minimalist TV Home, Control Center, Studio & Photo Screensaver |
| **Om Browser** | `com.om.tvbrowser` | `2.0.0` | 577 KB | TV Browser with Mouse/D-Pad/Movie Modes, AdShield & PIN Vault |
| **Om File Manager** | `com.om.tvfilebox` | `2.0.0` | 99 KB | Fast Storage Explorer, APK Installer & Wi-Fi File Transfer |

## Adding a New App (Zero-Code Update)
1. Upload your signed `.apk` to a GitHub Release in this repository (`Releases -> Draft a new release`).
2. Copy its direct `.apk` release asset URL and SHA-256 hash.
3. Add a new JSON object in [`apps.json`](apps.json) (use the in-app **Publish Guide** inside OM App Store to generate the JSON snippet automatically) and push.
