# Hello App Store (`com.hello.appstore`)

Native Android TV & Android Phone showcase and OTA app distributor for the **Hello Suite** by **Lakhbeer Shah** — published live at [lakhbeershah.github.io/hello-app-store](https://lakhbeershah.github.io/hello-app-store/).

Every APK and AAB published across the suite is reproducibly signed with the shared release certificate (`51:4D:50:7C:12:F3:42:98:1F:2F:9E:32:F9:B2:81:75:B1:69:C3:5B:07:66:26:78:9D:D4:4D:CD:48:FE:75:6B`) and carries its full SHA-256 checksum in [`apps.json`](apps.json) so Hello App Store and web users verify every binary before installation.

---

## Hello Suite Showcase (13 Apps)

| Icon | App Name | Package ID | Version | Size | Highlights & Repository |
| :---: | :--- | :--- | :--- | :---: | :--- |
| <img src="assets/icons/hello-app-store.png" width="44" alt="Hello App Store" /> | **Hello App Store** | `com.hello.appstore` | `2026.12.25.12.50` | `4.28 MB` | Unified catalog, live `%` queue notifications, SHA-256 verification & OTA self-updates · [Store Web](https://github.com/lakhbeershah/hello-app-store) / [Android](https://github.com/lakhbeershah/hello-app-store-android) |
| <img src="assets/icons/hello-tv-launcher.png" width="44" alt="Hello TV Launcher" /> | **Hello TV Launcher** | `com.hello.tvlauncher` | `2026.12.21.18.05` | `1.18 MB` | Minimal ad-free Android TV Leanback launcher & smart app dock · [Repo](https://github.com/lakhbeershah/hello-tv-launcher) |
| <img src="assets/icons/hello-tv-browser.png" width="44" alt="Hello TV Browser" /> | **Hello TV Browser** | `com.hello.tvbrowser` | `2026.12.25.12.50` | `1.37 MB` | Compact Phone bar, 4-tier Brave-grade AdBlock, D-Pad pointer, Private Vault & `MediaStyle` audio · [Repo](https://github.com/lakhbeershah/hello-tv-browser) |
| <img src="assets/icons/hello-file-manager.png" width="44" alt="Hello File Manager" /> | **Hello File Manager** | `com.hello.tvfilebox` | `2026.12.25.12.45` | `3.72 MB` | Phone & TV explorer, Empty Folder Cleaner, Wi-Fi HTTP Server + `MediaStyle` player & Office/PDF suite · [Repo](https://github.com/lakhbeershah/hello-tv-file-manager) |
| <img src="assets/icons/hello-tv.png" width="44" alt="Hello IPTV" /> | **Hello IPTV** | `com.hello.tv` | `2026.12.25.12.50` | `3.42 MB` | 276 live channels + M3U import, swipe EPG drawer, PiP `MediaStyle` controls & native phone UI · [Repo](https://github.com/lakhbeershah/hello-tv) |
| <img src="assets/icons/hello-gamebox.png" width="44" alt="Hello Gamebox" /> | **Hello Gamebox** | `com.hello.gamebox` | `2026.12.25.12.50` | `17.21 MB` | Retro NES console on Phone & TV + Wi-Fi companion gamepad with live Peer & Stop Remote notification · [Repo](https://github.com/lakhbeershah/hello-gamebox) |
| <img src="assets/icons/hello-duplicate-remover.png" width="44" alt="Hello Duplicate File Remover" /> | **Hello Duplicate File Remover** | `com.hello.duplicateremover` | `2026.12.21.11.13` | `7.38 MB` | MD5 + byte-level exact duplicate photo, video, audio & document cleaner · Catalog-hosted |
| <img src="assets/icons/hello-tube.png" width="44" alt="HelloTube" /> | **HelloTube** | `com.hello.tube` | `2026.12.25.19.00` | `4.42 MB` | ReVanced UI, Compass Explore + Studio launcher, endless ExoPlayer Shorts, live Comments, SponsorBlock & ad-free TV/Phone · [Repo](https://github.com/lakhbeershah/hello-tube) |
| <img src="assets/icons/hello-wardrobe.png" width="44" alt="Hello Wardrobe" /> | **Hello Wardrobe** | `com.hello.wardrobe` | `2026.12.24.19.20` | `4.15 MB` | Personal closet organizer, AI outfit studio & Android app/PWA catalog integration · Suite member |
| <img src="assets/icons/hello-file-opener.png" width="44" alt="Hello File Opener" /> | **Hello File Opener** | `com.hello.fileopener` | `2026.12.25.12.40` | `4.00 MB` | Zero-chrome default viewer with per-format Video/Audio/Image/PDF/Word/Sheet/ZIP HUDs & direct caller Back · [Repo](https://github.com/lakhbeershah/hello-file-opener) |
| <img src="assets/icons/hello-orientation.png" width="44" alt="Hello Rotation" /> | **Hello Rotation** | `com.hello.orientation` | `2026.12.25.12.50` | `1.07 MB` | Global 180°/360° orientation, Bed Mode hysteresis, Snapchat Anti-Hang Shield & Pause/Resume tray · [Repo](https://github.com/lakhbeershah/hello-orientation) |
| <img src="assets/icons/hello-media-studio.png" width="44" alt="Hello Media Studio" /> | **Hello Media Studio** | `com.hello.mediastudio` | `2026.12.25.11.15` | `1.97 MB` | Video→MP3, Audio Converter, Trimmer, Media3 Video Joiner, 28-template Collage Studio & Target-KB Image Lab · [Repo](https://github.com/lakhbeershah/hello-media-studio) |
| <img src="assets/icons/hello-doc-scanner.png" width="44" alt="Hello Scan & Vault" /> | **Hello Scan & Vault** | `com.hello.docscanner` | `2026.12.25.11.15` | `4.56 MB` | CameraX batch scan, 4-corner loupe warp, Magic Color / Stamp boost, PDF E-Sign/Lock, ML Kit OCR & Biometric Vault · [Repo](https://github.com/lakhbeershah/hello-doc-scanner) |

---

## Latest Release Verification (`hello-suite-2026.12.25.19.00`)

All binaries published across the suite are built with Release R8/ProGuard optimization, verified with Android `lintRelease`, unit-tested, and signed with the suite release key:

| Artifact | Size | SHA-256 |
| :--- | :---: | :--- |
| `HelloAppStore-2026.12.25.12.50.apk` | `4.28 MB` | `9C91C8E3E2CEE619EFF62F63395C59048B2220FFA2076570AAD0D76BE52F77FB` |
| `HelloWardrobe-2026.12.24.19.20.apk` | `4.15 MB` | `BAAC394AFCAD3EBFACD6844493D1917A7D173876EC4A4638CD354C6ABD38762D` |
| `HelloTvLauncher-2026.12.21.18.05.apk` | `1.18 MB` | `7DA11B64A1A511C74BA7D6790E45A90923627D9263AD1155495A9DECE2254FF2` |
| `HelloBrowser-OpenSource-2026.12.25.12.50.apk` | `1.37 MB` | `28D9B4BE3895E49418763A73CE2D902104D9E936217F150D5D6E5DB15C17CCCA` |
| `HelloFileManager-2026.12.25.12.45.apk` | `3.72 MB` | `C8DF5CB92563CBA29405CE578E41F1BBBE3B4B0A6A11A4C13CD77CD8129443E7` |
| `HelloTV-2026.12.25.12.50.apk` | `3.42 MB` | `9623DC724AE4731D96DECC438BA63C53FC604EC650F87B9DD43D82EAA7BF9C58` |
| `HelloGamebox-2026.12.25.12.50.apk` | `17.21 MB` | `FB6F790AA2421EB88EAAF7F87B27658B3793D2F5B9EE8B7AF47DA37453C9776B` |
| `HelloDuplicateRemover-2026.12.21.11.13.apk` | `7.38 MB` | `6592D139A70F2EBFCD780D237B2C500C8217E74EDED5EC9736E3909840CA2205` |
| `HelloTube-2026.12.25.19.00.apk` | `4.42 MB` | `BF0E385DCB0965A629D8BF80C5F527A9D9FA539A0AB13D69FB6A7B9856DC2045` |
| `HelloFileOpener-2026.12.25.12.40.apk` | `4.00 MB` | `7AFC1A9BAA5F125ED1ED61E1A057CB50817EC9BD837FECA516AF1B66D872B242` |
| `HelloOrientation-2026.12.25.12.50.apk` | `1.07 MB` | `2D52D030A8454F7CF683233B948D61FA64D4CE20844A82F61999B729DCDB97E5` |
| `HelloMediaStudio-2026.12.25.11.15.apk` | `1.97 MB` | `FD1F9C8A2BFA6A5207935DEDD9415645CC70266CD398D8BA9E7212F91A295402` |
| `HelloDocScanner-2026.12.25.11.15.apk` | `4.56 MB` | `9182D35981252F85BF8BDDA43870A02D3937913AC10CEF4CCB13CE97B9465497` |

> **Dual-Edition Releases:** `Hello TV Browser`, `Hello IPTV`, and `Hello Gamebox` also produce stripped `PlayStore` APKs & signed `.aab` bundles under `E:\HelloStudio\Output-Data\...\LATEST\` ready for Play Console submission (`*.clean` / `*.remoteplay`).
