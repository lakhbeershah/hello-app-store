# OM — Hello App Store

Official distribution hub for lightweight, ad-free **Android & Android TV** software crafted in **New Delhi, India** by **Lanbir Shah (Data Engineer)**.

## Live Storefront
- Hosted on GitHub Pages: **https://lakhbeershah.github.io/hello-app-store/**

## Hello TV Launcher Showcase (Captured Live on Xiaomi Android TV)
| Control Center & Live RAM | 3-Tab Studio (Clock, Sound & AdGuard DNS) |
|---|---|
| ![Hello TV Launcher Control Center](screenshots/launcher-control.png) | ![Hello TV Launcher Studio Clock](screenshots/launcher-studio-clock.png) |

| Studio Layout Customizer | Permissions & Default Home |
|---|---|
| ![Hello TV Launcher Studio Layout](screenshots/launcher-studio-layout.png) | ![Hello TV Launcher Studio Permissions](screenshots/launcher-studio-perms.png) |

| TV Home & App Dock | Live TV Preview |
|---|---|
| ![Hello TV Launcher Home](screenshots/launcher-home.png) | All screenshots captured live on Xiaomi Android TV (`1280×720`) |

## Two Editions Inside One Store
1. **Open-Source Apps (`.APK`)** — Full-featured direct sideload builds (includes bundled ROMs / curated 276-channel IPTV / Stream Hub tools).
2. **Play Store Apps (`.APK` + `.AAB`)** — Policy-clean builds with zero third-party stream URLs, zero bundled ROMs, and signed Google Play App Bundles (`.aab`) ready for Play Console submission.

## Suite Catalog (`om-suite-v2`)

| App | Open-Source Package | Open-Source APK | Play Store Package | Play Store APK / `.AAB` |
|---|---|---|---|---|
| **Hello TV Launcher** | `com.hello.tvlauncher` (`3.0`) | 36.8 MB | `com.hello.tvlauncher` (`3.0`) | 36.8 MB APK · 18.5 MB `.AAB` |
| **Hello TV Browser** | `com.hello.tvbrowser` (`2.0.0`) | 577 KB | `com.hello.tvbrowser` (`2.0.0`) | 568 KB APK · 819 KB `.AAB` |
| **Hello TV File Manager** | `com.hello.tvfilebox` (`2.0.0`) | 99 KB | `com.hello.tvfilebox` (`2.0.0`) | 99 KB APK · 152 KB `.AAB` |
| **Hello TV (IPTV)** | `com.xiaomi.tvplus.copy` (`1.6`) | 3.81 MB | `com.hello.cabletv` (`1.6.0` BYO-M3U) | 3.01 MB APK · 2.88 MB `.AAB` |
| **Hello Gamebox** | `com.gamebox.nes` (`1.0`) | 16.7 MB | `com.OmGamebox.remoteplay` (`1.0` Clean) | 1.78 MB APK · 2.63 MB `.AAB` |

## Integrity Verification
Every `.apk` and `.aab` in `om-suite-v2` carries its SHA-256 checksum inside [`apps.json`](apps.json) so users and reviewers can verify downloads before installing on Android TV or uploading to Play Console.
