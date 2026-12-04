const FALLBACK_STORE = {
  storeName: "Om App Store",
  shortName: "OM",
  developer: {
    name: "Lanbir Shah",
    role: "Data Engineer & App Developer",
    location: "New Delhi, India",
    github: "https://github.com/lakhbeershah",
    bio: "Data Engineer based in Delhi with a passion for building lightweight, open-source Android and Android TV apps for everyday life."
  },
  apps: [
    {
      id: "om-launcher",
      name: "Om Launcher",
      packageId: "com.om.tvlauncher",
      category: "Personalization · Android TV",
      version: "3.0",
      versionCode: 9,
      minSdk: "Android 8.0+",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "36.8 MB",
      rating: "4.9",
      reviewsCount: "42",
      accent: "#01875F",
      iconText: "OM",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmLauncher-release.apk",
      aabUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmLauncher-release.aab",
      aabSizeLabel: "18.5 MB",
      aabSha256": "3722FEB1E99D3A4E68311E5773BA18B80E9F71882ACC7D614351E609C329E099",
      sha256: "258B4F8101271430D4B6122FE5EEBDC6C1E4559E1E863757303C301CFD8E3CBD",
      shortDesc: "Clean, ad-free Android TV home launcher with Control Center, Studio customization & Photo Screensaver.",
      about: "Om Launcher replaces cluttered Android TV stock home screens with a clean, fast wallpaper-and-dock interface. Includes a Control Center, 3-tab Studio (Layout, Clock & System, Permissions), Ambient photo screensaver sync, and D-pad focus memory built for 1 GB–4 GB TV boxes.",
      features: [
        "Ad-free TV home screen with zero recommendations clutter",
        "3-tab Studio: Layout styling, Clock/Date system formats & Permissions manager",
        "Google Photos shared album & local ambient screensaver support",
        "Breathing glow Control Center button & seamless D-pad focus memory",
        "Built-in Bluetooth accessory pairing permission handling for Android 12–15"
      ],
      changelog: [
        "Added unified Clock & Date settings inside Studio synced with Screensaver",
        "Added Permissions & Default Home manager tab inside Studio",
        "Fixed Bluetooth nearby devices runtime prompt on newer Android TV versions"
      ],
      permissions: [
        "Accessibility Service (optional: maps remote Home/Menu keys cleanly)",
        "Storage / Photos (for local & synced screensaver photos)",
        "Nearby Devices / Bluetooth (for pairing TV remotes & audio)"
      ],
      screenshots: [],
      reviews: [
        { author: "Rohit Verma", stars: 5, date: "Dec 2026", text: "Runs super smooth on Mi TV with zero lag and clean photo screensaver." },
        { author: "Ankit Sharma", stars: 5, date: "Nov 2026", text: "Permissions tab inside Studio makes one-time TV setup effortless." }
      ]
    },
    {
      id: "om-browser",
      name: "Om Browser",
      packageId: "com.om.tvbrowser",
      category: "Tools & Video · Android TV",
      version: "2.0.0",
      versionCode: 2,
      minSdk: "Android 8.0+",
      targetSdk": "Android 15 (API 35)",
      sizeLabel: "577 KB",
      rating: "4.9",
      reviewsCount: "38",
      accent: "#0B57D0",
      iconText: "BR",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmBrowser-release.apk",
      aabUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmBrowser-release.aab",
      aabSizeLabel: "826 KB",
      aabSha256: "25D2F27536093A28CD9803AA6155A6C5EA2C50F7042DE35F108508548CB1C79C",
      sha256: "30AE1E09F38FA2B3F8408A8C6BC0DC00C5481D6FF64CE02FB8B6152863877E86",
      shortDesc: "Lightweight TV browser with virtual mouse, persistent D-Pad mode, Ad/Popup Shield & 4-tab PIN Private Vault.",
      about: "Om Browser is engineered specifically for Android TV remotes. Switch effortlessly between Virtual Mouse Pointer, Persistent D-Pad Navigator, and Movie Playback controls. Includes a toggleable Ad & Popunder Shield, 1080p hardware decode optimization, and a hidden PIN-locked Private Vault.",
      features: [
        "3 Control Modes: Mouse Pointer (default), Persistent D-Pad, and Auto-Exit Movie Mode",
        "Toggleable AdBlock ON/OFF inside Quick Menu with Popup, Clickjack & In-Video Ad Shield",
        "Secret 8-key PIN Vault (UP, UP, DOWN, DOWN, LEFT, LEFT, RIGHT, RIGHT) with 3x4 remote keypad",
        "Persistent Private Vault stores up to 4 open tabs, multi-site pins & private history under PIN lock",
        "1080p H.264 video playback priority & zero-lag virtual cursor rendering"
      ],
      changelog: [
        "Added Private PIN Vault with 4-tab auto-eviction, URL search & persistent history",
        "Added AdBlock ON/OFF toggle in Quick Menu & stronger popup/in-video ad shield",
        "Fixed Vault top bar Mouse focus lock and preserved D-Pad mode across page changes"
      ],
      permissions: [
        "Internet access for web browsing & streaming",
        "Post Notifications (optional: only if Background Audio is enabled)"
      ],
      screenshots: [
        { src: "screenshots/browser-home.png", caption: "Speed Dial & Search" },
        { src: "screenshots/browser-vault.png", caption: "Private Vault 4-Digit PIN Keypad" },
        { src: "screenshots/browser-menu.png", caption: "Quick Actions & AdBlock Controls" }
      ],
      reviews: [
        { author: "Saurabh Jain", stars: 5, date: "Dec 2026", text: "Mouse stays smooth even on 1080p streams and popup blocking works cleanly." },
        { author: "Karan Mehta", stars: 5, date: "Dec 2026", text: "The hidden 4-tab PIN vault with TV remote keypad is super handy." }
      ]
    },
    {
      id: "om-file-manager",
      name: "Om File Manager",
      packageId: "com.om.tvfilebox",
      category: "Utilities · TV & Phone",
      version: "2.0.0",
      versionCode: 11,
      minSdk: "Android 5.0+",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "99 KB",
      rating: "4.8",
      reviewsCount: "29",
      accent: "#D97706",
      iconText: "FM",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmFileManager-release.apk",
      aabUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmFileManager-release.aab",
      aabSizeLabel: "152 KB",
      aabSha256: "5DA39A0D3DC6EED948910D4E3E5C73D596BBE89A9EB4B999BEE69E67318FEC06",
      sha256: "1035B7251A7DE1AD5871143018223A72BF8BA2EE33ED8B506745159FE1753F3D",
      shortDesc: "99 KB file explorer, storage analyzer, APK installer & wireless phone-to-TV transfer tool.",
      about: "Built to take less than 100 KB on low-storage Android TVs, Om File Manager provides dual-pane folder browsing, multi-select copy/move/delete, duplicate & storage cleanup analysis, and a built-in Wi-Fi QR transfer server.",
      features: [
        "Tiny 99 KB footprint with zero bloat or background services",
        "Built-in Wi-Fi Phone QR Transfer server to push APKs & media wirelessly",
        "Storage Breakdown & duplicate file analysis",
        "Full remote D-pad multi-select & direct APK installation support"
      ],
      changelog: [
        "Updated branding to Om File Manager (com.om.tvfilebox)",
        "Verified Wi-Fi transfer and storage analyzer on Android 14 & 15 TVs"
      ],
      permissions: [
        "All Files Access / Storage (to browse folders, media & APK files)",
        "Request Install Packages (to sideload downloaded APKs cleanly)"
      ],
      screenshots: [
        { src: "screenshots/files-home.png", caption: "Storage Dashboard & Wi-Fi QR Transfer" },
        { src: "screenshots/files-browse.png", "caption": "Dual-Pane Folder Explorer" }
      ],
      reviews: [
        { author: "Deepak Nair", stars: 5, date: "Dec 2026", text: "99 KB and transfers APKs from phone browser in seconds." }
      ]
    },
    {
      id: "cable-tv",
      name: "Cable TV (IPTV)",
      packageId: "com.xiaomi.tvplus.copy",
      category: "Entertainment · IPTV",
      version: "1.6",
      versionCode: 7,
      minSdk: "Android 7.0+",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "3.8 MB",
      rating: "4.9",
      reviewsCount: "54",
      accent: "#EA580C",
      iconText: "TV",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/Cable_Tv.apk",
      aabUrl: "",
      aabSizeLabel: "",
      aabSha256: "",
      sha256: "B603B83602EED5EBE105A3DD65FE64692D8116D9E3489EA1E3AF11E420EEA522",
      shortDesc: "Ultra-fast open-source Android TV IPTV player with 276 curated channels, EPG & live weather HUD.",
      about: "Cable TV brings a classic cable-box channel surfing experience to Android TV. Built with 60fps smooth category navigation, unified EPG channel guide, instant stream switching, quality indicators (720p/1080p), and live Clock + Delhi Weather/AQI overlay.",
      features: [
        "276 curated live channels organized for rapid D-pad surfing",
        "Unified auto-shifting EPG guide & category jump menu",
        "Live quality badge, frame-rate indicator & bigger clock overlay",
        "Zero-buffer stream switching optimized for Android TV remotes"
      ],
      changelog: [
        "v1.6: Added live CPCB Azadpur AQI, larger clock HUD & stream quality badge",
        "Unified EPG auto-shift and 60fps instant menu scroll"
      ],
      permissions: [
        "Internet access for live IPTV HLS streams & EPG guide updates"
      ],
      screenshots: [
        { src: "screenshots/cabletv-live.png", caption: "Live Channel Guide, Quality Badge & Clock/Weather HUD" }
      ],
      reviews: [
        { author: "Vikas Gupta", stars: 5, date: "Dec 2026", text: "Feels just like real cable TV on Mi TV — EPG bar and channel switching are super snappy." }
      ]
    },
    {
      id: "gamebox-console",
      name: "GameBox Console",
      packageId: "com.gamebox.nes",
      category: "Games · NES Emulator",
      version: "1.1.0",
      versionCode: 1,
      minSdk: "Android 7.0+",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "3.7 MB",
      rating: "4.9",
      reviewsCount: "47",
      accent: "#2563EB",
      iconText: "GB",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/GameBox-v1.1.0.apk",
      aabUrl: "",
      aabSizeLabel: "",
      aabSha256: "",
      sha256: "9DB2DD71BF8E6AA607F7815C6A1915814F9B20246F828A0E5D95D27EAF3EFE2D",
      shortDesc: "Open-source retro NES game console for Android TV with 120+ ready titles & dual controller support.",
      about: "GameBox turns your Android TV into an instant retro NES arcade console. Browse downloaded classics, favorites, popular picks, and an open-source online catalog — play directly with TV remote D-pad or dual USB/Bluetooth gamepads.",
      features: [
        "120+ curated classic titles + Open-Source Library browser (900+ titles)",
        "Favorites, Page ±10 jump & instant Search built for TV remotes",
        "Dual P1/P2 Gamepad & TV Remote controls out of the box",
        "Zero external emulator configuration required"
      ],
      changelog: [
        "v1.1.0: Connected open-source GameBox NES library & improved P1/P2 controller mapping"
      ],
      permissions: [
        "Storage & Internet (optional, to fetch additional ROMs from the open catalog)"
      ],
      screenshots: [
        { src: "screenshots/gamebox-list.png", caption: "GameBox Library, Favorites & Controller HUD" },
        { src: "screenshots/gamebox-play.png", caption: "Instant Fullscreen NES Playback on TV" }
      ],
      reviews: [
        { author: "Manish Tiwari", stars: 5, date: "Dec 2026", text: "Zero setup needed! Just installed the APK and played 150-in-1 right on my TV." }
      ]
    }
  ]
};

let storeData = FALLBACK_STORE;
let activeTab = 'apk'; // 'apk' | 'playstore' | 'dev'
let selectedAppId = null;
let searchText = '';

const mainContent = document.getElementById('mainContent');
const searchInput = document.getElementById('searchInput');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('om_store_theme', theme);
  if (theme === 'dark') {
    themeIcon.textContent = '☀';
    themeLabel.textContent = 'Light';
  } else {
    themeIcon.textContent = '☾';
    themeLabel.textContent = 'Dark';
  }
}

const savedTheme = localStorage.getItem('om_store_theme') || 'light';
applyTheme(savedTheme);

themeToggleBtn.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

function getLocalReviews(appId) {
  try {
    return JSON.parse(localStorage.getItem(`om_reviews_${appId}`) || '[]');
  } catch {
    return [];
  }
}

function addLocalReview(appId, author, stars, text) {
  const list = getLocalReviews(appId);
  list.unshift({ author, stars, date: 'Just now', text });
  localStorage.setItem(`om_reviews_${appId}`, JSON.stringify(list));
}

function starsStr(n) {
  const count = Math.max(1, Math.min(5, Math.round(n)));
  return '★'.repeat(count) + '☆'.repeat(5 - count);
}

function copyHash(val) {
  navigator.clipboard?.writeText(val).then(() => showToast('SHA-256 copied'));
}

function renderAppList() {
  const q = searchText.trim().toLowerCase();
  const isPlayStore = activeTab === 'playstore';

  const filtered = storeData.apps.filter(app => {
    if (isPlayStore && !app.aabUrl) return false;
    if (!q) return true;
    return [app.name, app.packageId, app.shortDesc, app.category].some(s => s.toLowerCase().includes(q));
  });

  const heading = isPlayStore ? 'Play Store Bundles (.AAB)' : 'All Apps (Direct APK)';
  const subNote = isPlayStore
    ? `${filtered.length} signed Android App Bundles for Google Play Console`
    : `${filtered.length} open-source Android & TV apps`;

  mainContent.innerHTML = `
    <div class="list-header">
      <h1>${heading}</h1>
      <span class="list-count">${subNote}</span>
    </div>
    ${filtered.length ? `
      <div class="store-list">
        ${filtered.map((app, idx) => {
          const dlUrl = isPlayStore ? app.aabUrl : app.downloadUrl;
          const dlSize = isPlayStore ? app.aabSizeLabel : app.sizeLabel;
          const btnText = isPlayStore ? 'Get .AAB' : 'Install';
          return `
            <div class="app-row" data-app-id="${app.id}" role="button" tabindex="0">
              <div class="row-rank">${idx + 1}</div>
              <div class="app-icon-box" style="background:${app.accent};">${app.iconText}</div>
              <div class="row-body">
                <div class="row-title-line">
                  <span class="row-title">${app.name}</span>
                  <span class="row-pkg">${app.packageId}</span>
                </div>
                <div class="row-meta">
                  <span>${app.category}</span>
                  <span>·</span>
                  <span>v${app.version}</span>
                  <span>·</span>
                  <span>${dlSize}</span>
                  <span>·</span>
                  <span class="star-inline">${app.rating} ★</span>
                </div>
              </div>
              <div class="row-action">
                <a class="btn-install" href="${dlUrl}" download onclick="event.stopPropagation()">${btnText}</a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : `<p class="detail-text" style="padding:20px 0;">No matching apps found.</p>`}
  `;

  mainContent.querySelectorAll('[data-app-id]').forEach(row => {
    row.addEventListener('click', () => {
      selectedAppId = row.dataset.appId;
      renderAppDetail(selectedAppId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderAppDetail(appId) {
  const app = storeData.apps.find(a => a.id === appId);
  if (!app) {
    selectedAppId = null;
    render();
    return;
  }
  const allReviews = [...getLocalReviews(app.id), ...(app.reviews || [])];
  const isPlayTab = activeTab === 'playstore';

  mainContent.innerHTML = `
    <button id="btnBackToList" class="back-link" type="button">← Back to Apps</button>

    <section class="detail-hero">
      <div class="app-icon-box detail-icon" style="background:${app.accent};">${app.iconText}</div>
      <div>
        <h1 class="detail-title">${app.name}</h1>
        <button id="btnOpenDevFromApp" class="detail-dev" type="button">${storeData.developer.name} · Open Source</button>
        <div class="detail-pkg">${app.packageId} · v${app.version} (build ${app.versionCode})</div>
      </div>
    </section>

    <section class="detail-stats">
      <div class="stat-item">
        <span class="stat-val">${app.rating} ★</span>
        <span class="stat-lbl">${allReviews.length} reviews</span>
      </div>
      <div class="stat-item">
        <span class="stat-val">${isPlayTab && app.aabSizeLabel ? app.aabSizeLabel : app.sizeLabel}</span>
        <span class="stat-lbl">${isPlayTab && app.aabUrl ? 'Play Store .AAB' : 'APK Size'}</span>
      </div>
      <div class="stat-item">
        <span class="stat-val">${app.minSdk}</span>
        <span class="stat-lbl">Minimum OS</span>
      </div>
      <div class="stat-item">
        <span class="stat-val">${app.targetSdk}</span>
        <span class="stat-lbl">Target SDK</span>
      </div>
    </section>

    <div class="detail-actions">
      <a class="btn-install" href="${app.downloadUrl}" download>Install APK (${app.sizeLabel})</a>
      ${app.aabUrl ? `<a class="btn-secondary" href="${app.aabUrl}" download>Play Store Bundle (.AAB · ${app.aabSizeLabel})</a>` : ''}
    </div>

    ${app.screenshots && app.screenshots.length ? `
      <section class="detail-section">
        <h2>Screenshots</h2>
        <div class="shots-strip">
          ${app.screenshots.map(s => `
            <div class="shot-card" data-shot="${s.src}">
              <img src="${s.src}" alt="${s.caption}" loading="lazy" />
              <div class="shot-cap">${s.caption}</div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : ''}

    <section class="detail-section">
      <h2>About this app</h2>
      <p class="detail-text">${app.about}</p>
    </section>

    <section class="detail-section">
      <h2>Features</h2>
      <ul class="bullet-list">
        ${app.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-section">
      <h2>What's new</h2>
      <ul class="bullet-list">
        ${app.changelog.map(c => `<li>${c}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-section">
      <h2>App permissions &amp; requirements</h2>
      <ul class="bullet-list">
        ${app.permissions.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-section">
      <h2>Verified APK Checksum (SHA-256)</h2>
      <div class="checksum-box">
        <span class="checksum-hash">${app.sha256}</span>
        <button id="btnCopySha" class="btn-secondary" type="button">Copy</button>
      </div>
    </section>

    <section class="detail-section">
      <h2>Ratings and reviews</h2>
      <form id="reviewForm" class="review-form">
        <div class="review-form-row">
          <input id="revAuthor" type="text" placeholder="Your name" required style="flex:1; min-width:140px;" />
          <select id="revStars">
            <option value="5">5 ★</option>
            <option value="4">4 ★</option>
            <option value="3">3 ★</option>
            <option value="2">2 ★</option>
            <option value="1">1 ★</option>
          </select>
        </div>
        <textarea id="revText" rows="2" placeholder="Write a review for ${app.name}..." required></textarea>
        <div><button class="btn-install" type="submit">Post review</button></div>
      </form>

      <div>
        ${allReviews.map(r => `
          <div class="review-item">
            <div class="review-head">
              <span class="review-author">${r.author} <span class="star-inline">${starsStr(r.stars)}</span></span>
              <span class="review-date">${r.date}</span>
            </div>
            <p class="detail-text">${r.text}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('btnBackToList').onclick = () => {
    selectedAppId = null;
    render();
  };
  document.getElementById('btnOpenDevFromApp').onclick = () => {
    selectedAppId = null;
    activeTab = 'dev';
    render();
  };
  document.getElementById('btnCopySha').onclick = () => copyHash(app.sha256);

  mainContent.querySelectorAll('[data-shot]').forEach(el => {
    el.addEventListener('click', () => {
      lightboxImg.src = el.dataset.shot;
      lightbox.hidden = false;
    });
  });

  document.getElementById('reviewForm').onsubmit = e => {
    e.preventDefault();
    const author = document.getElementById('revAuthor').value.trim();
    const stars = Number(document.getElementById('revStars').value);
    const text = document.getElementById('revText').value.trim();
    if (!author || !text) return;
    addLocalReview(app.id, author, stars, text);
    showToast('Review added');
    renderAppDetail(app.id);
  };
}

function renderDevView() {
  const d = storeData.developer;
  mainContent.innerHTML = `
    <div class="list-header">
      <h1>Developer</h1>
      <span class="list-count">Open Source</span>
    </div>

    <div class="dev-card">
      <h2 style="font-size:22px; margin-bottom:4px;">${d.name}</h2>
      <p style="color:var(--accent); font-weight:600; font-size:14px; margin-bottom:10px;">${d.role} · ${d.location}</p>
      <p class="detail-text" style="margin-bottom:16px;">${d.bio}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a class="btn-install" href="${d.github}" target="_blank" rel="noopener">GitHub Profile</a>
        <a class="btn-secondary" href="https://github.com/lakhbeershah/om-app-store/releases" target="_blank" rel="noopener">All APK &amp; AAB Releases</a>
      </div>
    </div>

    <div class="dev-card">
      <h3 style="font-size:16px; margin-bottom:8px;">Apps Published on Om App Store (${storeData.apps.length})</h3>
      <ul class="bullet-list">
        ${storeData.apps.map(a => `<li><strong>${a.name}</strong> (<code>${a.packageId}</code>) — v${a.version} (${a.sizeLabel})</li>`).join('')}
      </ul>
    </div>
  `;
}

function render() {
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === activeTab);
  });

  if (selectedAppId) {
    renderAppDetail(selectedAppId);
  } else if (activeTab === 'dev') {
    renderDevView();
  } else {
    renderAppList();
  }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    selectedAppId = null;
    render();
  });
});

document.getElementById('btnLogoHome').addEventListener('click', () => {
  activeTab = 'apk';
  selectedAppId = null;
  searchText = '';
  searchInput.value = '';
  render();
});

searchInput.addEventListener('input', e => {
  searchText = e.target.value;
  selectedAppId = null;
  if (activeTab === 'dev') activeTab = 'apk';
  render();
});

document.getElementById('lightboxClose').onclick = () => { lightbox.hidden = true; };
lightbox.onclick = e => { if (e.target === lightbox) lightbox.hidden = true; };

fetch('./apps.json', { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : null))
  .then(data => {
    if (data && Array.isArray(data.apps)) {
      storeData = data;
      render();
    }
  })
  .catch(() => {});

render();
