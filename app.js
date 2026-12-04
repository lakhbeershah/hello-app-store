const FALLBACK_DATA = {
  storeName: "OM",
  storeFullName: "Om App Store",
  tagline: "Open-Source Android & TV App Distribution",
  developer: {
    name: "Lanbir Shah",
    role: "Data Engineer & Open-Source App Developer",
    location: "New Delhi, India",
    github: "https://github.com/lakhbeershah",
    bio: "Data Engineer by profession, indie Android & Android TV developer by passion. Building fast, zero-bloat, privacy-respecting open-source tools and entertainment apps designed for everyday life."
  },
  apps: [
    {
      id: "om-launcher",
      name: "Om Launcher",
      subtitle: "Minimalist Ad-Free Android TV Home & Screensaver Studio",
      category: "TV Suite",
      status: "live",
      featured: true,
      badge: "FLAGSHIP",
      accent: "#00E5FF",
      packageId: "com.om.tvlauncher",
      version: "3.0",
      versionCode: 9,
      minSdk: "Android 8.0 (API 26)",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "36.8 MB",
      sizeBytes: 38608549,
      sha256: "258B4F8101271430D4B6122FE5EEBDC6C1E4559E1E863757303C301CFD8E3CBD",
      updatedAt: "2026-12-04",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmLauncher-release.apk",
      iconType: "launcher",
      summary: "Zero-bloat Android TV home replacement featuring Control Center, Studio customization, Google Photos Ambient screensaver sync, unified clock controls, and smooth D-pad dock navigation.",
      highlights: [
        "100% Ad-Free Home Experience with Control Center & Studio",
        "Ambient Photo Screensaver with Unified Clock & Date Controls",
        "Dedicated Permissions & Default Home Manager built right in",
        "Zero-lag D-Pad navigation with focus memory across dock cards"
      ],
      changelog: [
        "Added breathing glow indicator on top-left Control Center selection",
        "Built 3-tab Studio (Layout, Clock & System, Permissions) & 2-tab Screensaver setup",
        "Fixed Bluetooth device discovery runtime permissions on Android 12–15 TVs",
        "Tightened dock collapse layout and exact UP/DOWN focus recall"
      ]
    },
    {
      id: "om-browser",
      name: "Om Browser",
      subtitle: "TV-First Web Browser with AdShield & PIN-Locked Private Vault",
      category: "TV Suite",
      status: "live",
      featured: true,
      badge: "UPDATED",
      accent: "#10B981",
      packageId: "com.om.tvbrowser",
      version: "2.0.0",
      versionCode: 2,
      minSdk: "Android 8.0 (API 26)",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "577 KB",
      sizeBytes: 590489,
      sha256: "30AE1E09F38FA2B3F8408A8C6BC0DC00C5481D6FF64CE02FB8B6152863877E86",
      updatedAt: "2026-12-04",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmBrowser-release.apk",
      iconType: "browser",
      summary: "Ultra-lightweight TV browser built for remote controls. Features virtual mouse cursor, persistent D-pad navigator, Movie mode, aggressive Popup/Ad/In-Video Shield with Quick Menu toggle, and an isolated 4-tab PIN Private Vault.",
      highlights: [
        "3 Remote Control Modes: Smooth Mouse, Persistent D-Pad & Movie Mode",
        "Toggleable AdBlock, Popunder Neutralizer & In-Video Ad Skipper",
        "Secret 8-Key Private PIN Vault with 4 persistent tabs & isolated history",
        "1080p Hardware H.264 playback optimization & zero-lag cursor overlay"
      ],
      changelog: [
        "Added Private PIN Vault triggered by UP, UP, DOWN, DOWN, LEFT, LEFT, RIGHT, RIGHT",
        "Added Quick Menu AdBlock ON/OFF toggle with enhanced popup & VAST shield",
        "Fixed Vault top-bar Mouse focus trap and persistent D-Pad across pages",
        "Auto-reverts Movie Mode to Mouse on video exit & optimized 1080p buffering"
      ]
    },
    {
      id: "om-file-manager",
      name: "Om File Manager",
      subtitle: "100 KB TV Storage Explorer, APK Installer & Wi-Fi File Transfer",
      category: "Utilities",
      status: "live",
      featured: false,
      badge: "TINY 100 KB",
      accent: "#F59E0B",
      packageId: "com.om.tvfilebox",
      version: "2.0.0",
      versionCode: 11,
      minSdk: "Android 5.0 (API 21)",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "99 KB",
      sizeBytes: 100885,
      sha256: "1035B7251A7DE1AD5871143018223A72BF8BA2EE33ED8B506745159FE1753F3D",
      updatedAt: "2026-12-04",
      downloadUrl: "https://github.com/lakhbeershah/om-app-store/releases/download/om-suite-v1/OmFileManager-release.apk",
      iconType: "files",
      summary: "Pocket-sized Android TV file explorer with built-in HTTP Wi-Fi Transfer server, storage analyzer, and seamless APK sideloader.",
      highlights: [
        "Just 99 KB APK with zero background telemetry or ads",
        "Built-in Wi-Fi Transfer Server to send APKs & media from phone/PC",
        "Storage Breakdown Analysis & Category File Browser",
        "Full Android 5 to Android 15 (API 21–35) TV & Mobile compatibility"
      ],
      changelog: [
        "Rebranded to Om File Manager (com.om.tvfilebox)",
        "Verified Wi-Fi transfer, storage analyzer & direct APK install on Android 14/15 TVs"
      ]
    },
    {
      id: "cable-tv-iptv",
      name: "Cable TV (IPTV)",
      subtitle: "Ultra-Fast Live IPTV Player with Curated Channels & Live EPG",
      category: "Pipeline",
      status: "coming_soon",
      featured: false,
      badge: "NEXT DEPLOY",
      accent: "#38BDF8",
      packageId: "com.om.cabletv",
      version: "v1.6.0 (Pipeline)",
      versionCode: 16,
      minSdk: "Android 8.0 (API 26)",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "Coming to OM",
      sizeBytes: 0,
      sha256: "Pending Om App Store Release Upload",
      updatedAt: "Pipeline",
      downloadUrl: "",
      iconType: "iptv",
      summary: "High-speed Android TV IPTV player with 276 curated channels, unified auto-shifting EPG, zero-buffer playback, and live Clock HUD.",
      highlights: [
        "60fps Smooth Channel Scrolling & Instant Category Jump",
        "Unified EPG Auto-Shift & Live Quality Badges",
        "Clock & Live Weather/AQI HUD built for TV viewing"
      ],
      changelog: ["Scheduled for direct APK deployment on Om App Store"]
    },
    {
      id: "gamebox-console",
      name: "GameBox Console",
      subtitle: "Retro NES Emulator Game Console Built for TV Remotes & Gamepads",
      category: "Pipeline",
      status: "coming_soon",
      featured: false,
      badge: "NEXT DEPLOY",
      accent: "#FB7185",
      packageId: "com.gamebox.nes",
      version: "v1.1.0 (Pipeline)",
      versionCode: 11,
      minSdk: "Android 8.0 (API 26)",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: "Coming to OM",
      sizeBytes: 0,
      sha256: "Pending Om App Store Release Upload",
      updatedAt: "Pipeline",
      downloadUrl: "",
      iconType: "gamepad",
      summary: "Plug-and-play retro game console for Android TV with curated ROM library, dual-controller support, instant save/resume, and Couch-friendly D-pad/Gamepad UI.",
      highlights: [
        "120+ Ready-to-Play Retro Titles & Curated Favorites Tab",
        "Dual P1/P2 Gamepad & TV Remote Input Support",
        "Zero-setup instant ROM launching on Android TV"
      ],
      changelog: ["Scheduled for direct APK deployment on Om App Store"]
    }
  ]
};

const ICONS = {
  launcher: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2.5" y="4.5" width="19" height="13" rx="2.2"/><path d="M8 20.5h8M12 17.5v3"/><path d="M7 9.5h4M7 13h10"/></svg>`,
  browser: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  files: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 6.5A2 2 0 0 1 5 4.5h4.2l2 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11Z"/></svg>`,
  iptv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m9 3 3 3 3-3M7 12h10"/></svg>`,
  gamepad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2.5" y="7" width="19" height="10" rx="4.5"/><path d="M7.5 10v4M5.5 12h4M15.5 11h.01M17.5 13h.01"/></svg>`
};

let storeData = FALLBACK_DATA;
let currentView = 'store';
let currentFilter = 'All';
let searchQuery = '';
let selectedAppId = 'om-launcher';

const stageViewport = document.getElementById('stageViewport');
const inspectorDrawer = document.getElementById('inspectorDrawer');
const viewTitle = document.getElementById('viewTitle');
const searchInput = document.getElementById('searchInput');
const liveCountLabel = document.getElementById('liveCountLabel');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function copyText(text, label) {
  if (!text) return;
  navigator.clipboard?.writeText(text).then(() => showToast(`${label} copied`))
    .catch(() => showToast('Copy failed — select manually'));
}

function getSelectedApp() {
  return storeData.apps.find(a => a.id === selectedAppId) || storeData.apps[0];
}

function renderInspector(openMobile = false) {
  const app = getSelectedApp();
  if (!app) return;
  const isLive = app.status === 'live';

  inspectorDrawer.innerHTML = `
    <button class="btn-ghost close-drawer-btn" type="button" id="btnCloseDrawer">Close</button>
    <div class="inspector-head">
      <div class="app-icon" style="color:${app.accent}; border-color:${app.accent}44;">
        ${ICONS[app.iconType] || ICONS.launcher}
      </div>
      <div>
        <div class="inspector-title">${app.name}</div>
        <div class="inspector-sub">${app.subtitle}</div>
      </div>
    </div>

    <p style="font-size:13px; color:var(--text-secondary); line-height:1.55;">${app.summary}</p>

    ${isLive
      ? `<a class="btn-dl btn-dl-full" href="${app.downloadUrl}" download>
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 19h16"/></svg>
           Download APK (${app.sizeLabel})
         </a>`
      : `<button class="btn-dl btn-dl-full disabled" type="button" disabled>Next Release in Pipeline</button>`
    }

    <div class="spec-grid">
      <div class="spec-cell">
        <div class="spec-k">Version</div>
        <div class="spec-v">${app.version}</div>
      </div>
      <div class="spec-cell">
        <div class="spec-k">Package ID</div>
        <div class="spec-v">${app.packageId}</div>
      </div>
      <div class="spec-cell">
        <div class="spec-k">Min Android</div>
        <div class="spec-v">${app.minSdk}</div>
      </div>
      <div class="spec-cell">
        <div class="spec-k">Target SDK</div>
        <div class="spec-v">${app.targetSdk}</div>
      </div>
    </div>

    <div class="sha-box">
      <div class="sha-row">
        <span class="section-label" style="margin:0;">SHA-256 Checksum</span>
        <button class="btn-ghost" type="button" id="btnCopySha">Copy</button>
      </div>
      <div class="sha-code">${app.sha256}</div>
    </div>

    <div>
      <div class="section-label">Key Capabilities</div>
      <ul class="list-clean">
        ${app.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>

    <div>
      <div class="section-label">Release Notes</div>
      <ul class="list-clean">
        ${app.changelog.map(c => `<li>${c}</li>`).join('')}
      </ul>
    </div>
  `;

  const copyBtn = document.getElementById('btnCopySha');
  if (copyBtn) copyBtn.onclick = () => copyText(app.sha256, 'SHA-256');
  const closeBtn = document.getElementById('btnCloseDrawer');
  if (closeBtn) closeBtn.onclick = () => inspectorDrawer.classList.remove('mobile-open');

  if (openMobile && window.innerWidth <= 1080) {
    inspectorDrawer.classList.add('mobile-open');
  }
}

function appCardHtml(app) {
  const isLive = app.status === 'live';
  const selected = app.id === selectedAppId ? 'selected' : '';
  return `
    <article class="app-card ${selected}" data-app-id="${app.id}" tabindex="0">
      <div class="card-top">
        <div class="card-ident">
          <div class="app-icon" style="color:${app.accent}; border-color:${app.accent}44;">
            ${ICONS[app.iconType] || ICONS.launcher}
          </div>
          <div class="card-title-group">
            <div class="card-title">${app.name}</div>
            <div class="card-pkg">${app.packageId}</div>
          </div>
        </div>
        <span class="badge ${isLive ? 'live' : 'soon'}">${app.badge}</span>
      </div>
      <div class="card-sub">${app.subtitle}</div>
      <div class="card-foot">
        <span class="meta-mono">v${app.version} • ${app.sizeLabel}</span>
        ${isLive
          ? `<a class="btn-dl" href="${app.downloadUrl}" download onclick="event.stopPropagation()">APK</a>`
          : `<span class="btn-dl disabled">Soon</span>`
        }
      </div>
    </article>
  `;
}

function bindCardEvents() {
  stageViewport.querySelectorAll('[data-app-id]').forEach(card => {
    card.addEventListener('click', () => {
      selectedAppId = card.dataset.appId;
      stageViewport.querySelectorAll('.app-card').forEach(c => c.classList.toggle('selected', c.dataset.appId === selectedAppId));
      renderInspector(true);
    });
  });
}

function renderStoreView(forcedCategory = null) {
  const q = searchQuery.trim().toLowerCase();
  const list = storeData.apps.filter(app => {
    const catOk = forcedCategory
      ? (forcedCategory === 'Pipeline' ? app.status !== 'live' : app.category === forcedCategory)
      : (currentFilter === 'All' || (currentFilter === 'Live' ? app.status === 'live' : app.category === currentFilter));
    const searchOk = !q || [app.name, app.subtitle, app.packageId, app.summary, app.category].some(s => s.toLowerCase().includes(q));
    return catOk && searchOk;
  });

  const liveApps = storeData.apps.filter(a => a.status === 'live').length;
  const totalBytes = storeData.apps.reduce((acc, a) => acc + (a.sizeBytes || 0), 0);
  const totalMb = (totalBytes / (1024 * 1024)).toFixed(1);

  const heroBanner = !forcedCategory && !q ? `
    <section class="spotlight-card">
      <div>
        <div class="spotlight-eyebrow">OPEN-SOURCE RELEASES • BY ${storeData.developer.name.toUpperCase()}</div>
        <h2 class="spotlight-title">Clean Android &amp; TV Apps.<br/>Direct Signed APKs.</h2>
        <p class="spotlight-desc">Built in New Delhi for smooth everyday TV &amp; Android use — zero telemetry, zero ads, open release checksums, and instant sideload downloads.</p>
      </div>
      <div class="spotlight-stats">
        <div class="stat-box">
          <div class="stat-num">${liveApps} Live APKs</div>
          <div class="stat-lbl">Signed &amp; Verified</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">${totalMb} MB</div>
          <div class="stat-lbl">Combined Suite Size</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">API 21–35</div>
          <div class="stat-lbl">Android 5 to 15 Ready</div>
        </div>
        <div class="stat-box">
          <div class="stat-num">2 Upcoming</div>
          <div class="stat-lbl">IPTV &amp; GameBox Next</div>
        </div>
      </div>
    </section>
  ` : '';

  const filtersHtml = !forcedCategory ? `
    <div class="filter-row">
      <div class="chip-group">
        ${['All', 'Live', 'TV Suite', 'Utilities', 'Pipeline'].map(f =>
          `<button class="filter-chip ${currentFilter === f ? 'active' : ''}" data-filter="${f}" type="button">${f}</button>`
        ).join('')}
      </div>
      <span class="meta-mono">${list.length} app(s) shown</span>
    </div>
  ` : `<div class="filter-row"><span class="section-label" style="margin:0;">${forcedCategory} Collection</span><span class="meta-mono">${list.length} app(s)</span></div>`;

  stageViewport.innerHTML = `
    ${heroBanner}
    ${filtersHtml}
    ${list.length
      ? `<div class="apps-grid">${list.map(appCardHtml).join('')}</div>`
      : `<div class="panel-card"><p style="color:var(--text-secondary);">No apps match "${searchQuery}".</p></div>`
    }
  `;

  stageViewport.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      renderView();
    });
  });
  bindCardEvents();
}

function renderPublishView() {
  stageViewport.innerHTML = `
    <div class="panel-card">
      <div class="spotlight-eyebrow">DEPLOY NEW APP TO OM STORE</div>
      <h2 style="font-family:'Outfit',sans-serif; font-size:22px; margin-bottom:6px;">APK Manifest Generator</h2>
      <p style="font-size:13.5px; color:var(--text-secondary); line-height:1.5;">
        Upload any new <code>.apk</code> (like Cable TV or GameBox Console) to GitHub Releases in <strong>lakhbeershah/om-app-store</strong>, then paste its details below to generate the entry for <code>apps.json</code>.
      </p>

      <div class="form-grid">
        <div class="field"><label>App Name</label><input id="pName" value="Cable TV (IPTV)" /></div>
        <div class="field"><label>Package ID</label><input id="pPkg" value="com.om.cabletv" /></div>
        <div class="field"><label>Version</label><input id="pVer" value="1.6.0" /></div>
        <div class="field"><label>APK Size Label</label><input id="pSize" value="3.8 MB" /></div>
        <div class="field"><label>Category</label>
          <select id="pCat"><option>TV Suite</option><option>Utilities</option><option>Entertainment</option></select>
        </div>
        <div class="field"><label>Badge</label><input id="pBadge" value="NEW" /></div>
        <div class="field full"><label>GitHub Release APK Download URL</label><input id="pUrl" value="https://github.com/lakhbeershah/om-app-store/releases/download/cable-tv-v1.6.0/Cable_Tv.apk" /></div>
        <div class="field full"><label>Short Subtitle</label><input id="pSub" value="Ultra-fast Android TV IPTV Player with 276 curated channels" /></div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
        <span class="section-label" style="margin:0;">apps.json Entry Preview</span>
        <button class="btn-dl" id="btnCopyManifest" type="button">Copy JSON Block</button>
      </div>
      <pre id="manifestPreview" class="code-preview"></pre>
    </div>
  `;

  const updatePreview = () => {
    const name = document.getElementById('pName').value.trim();
    const entry = {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name,
      subtitle: document.getElementById('pSub').value.trim(),
      category: document.getElementById('pCat').value,
      status: "live",
      featured: true,
      badge: document.getElementById('pBadge').value.trim() || "LIVE",
      accent: "#00E5FF",
      packageId: document.getElementById('pPkg').value.trim(),
      version: document.getElementById('pVer').value.trim(),
      versionCode: 1,
      minSdk: "Android 8.0 (API 26)",
      targetSdk: "Android 15 (API 35)",
      sizeLabel: document.getElementById('pSize').value.trim(),
      sizeBytes: 0,
      sha256: "Run Get-FileHash -Algorithm SHA256 on APK",
      updatedAt: new Date().toISOString().slice(0, 10),
      downloadUrl: document.getElementById('pUrl').value.trim(),
      iconType: "iptv",
      summary: document.getElementById('pSub').value.trim(),
      highlights: ["Verified APK release from OM App Store"],
      changelog: ["Initial public APK release on OM App Store"]
    };
    document.getElementById('manifestPreview').textContent = JSON.stringify(entry, null, 2);
  };

  ['pName', 'pPkg', 'pVer', 'pSize', 'pCat', 'pBadge', 'pUrl', 'pSub'].forEach(id => {
    document.getElementById(id).addEventListener('input', updatePreview);
  });
  document.getElementById('btnCopyManifest').onclick = () => copyText(document.getElementById('manifestPreview').textContent, 'JSON snippet');
  updatePreview();
}

function renderDeveloperView() {
  const dev = storeData.developer;
  stageViewport.innerHTML = `
    <div class="panel-card">
      <div class="dev-hero">
        <div class="dev-badge-lg">LS</div>
        <div>
          <div class="spotlight-eyebrow">OPEN-SOURCE DEVELOPER</div>
          <h2 style="font-family:'Outfit',sans-serif; font-size:26px; font-weight:800;">${dev.name}</h2>
          <p style="color:var(--accent); font-size:13.5px; font-weight:600; margin-top:2px;">${dev.role} • ${dev.location}</p>
        </div>
      </div>
      <p style="margin-top:16px; color:var(--text-secondary); font-size:14px; line-height:1.65;">${dev.bio}</p>

      <div style="display:flex; gap:10px; margin-top:18px; flex-wrap:wrap;">
        <a class="btn-dl" href="${dev.github}" target="_blank" rel="noopener">GitHub @lakhbeershah</a>
        <a class="btn-dl" style="background:var(--bg-elevated); color:var(--text-primary); border-color:var(--border-strong);" href="https://github.com/lakhbeershah/om-app-store/releases" target="_blank" rel="noopener">View All APK Releases</a>
      </div>
    </div>

    <div class="panel-card">
      <div class="section-label">Engineering Focus &amp; Stack</div>
      <ul class="list-clean">
        <li>Data Engineering &amp; Scalable ETL Pipelines paired with low-overhead Android/TV tools</li>
        <li>Android TV D-Pad Ergonomics, Custom Launchers, Ad-Shielded WebView Browsers &amp; IPTV</li>
        <li>Zero bloat, minimal APK footprints (as small as 99 KB), and transparent SHA-256 checksums</li>
      </ul>
    </div>
  `;
}

function renderView() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === currentView);
  });

  if (currentView === 'store') {
    viewTitle.textContent = 'Discover';
    renderStoreView(null);
  } else if (currentView === 'tv-suite') {
    viewTitle.textContent = 'TV Suite';
    renderStoreView('TV Suite');
  } else if (currentView === 'pipeline') {
    viewTitle.textContent = 'Upcoming Pipeline';
    renderStoreView('Pipeline');
  } else if (currentView === 'publish') {
    viewTitle.textContent = 'Deploy App';
    renderPublishView();
  } else if (currentView === 'developer') {
    viewTitle.textContent = 'Developer';
    renderDeveloperView();
  }
  renderInspector(false);
}

// Navigation Bindings
document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', () => {
    currentView = el.dataset.nav;
    renderView();
  });
});

document.getElementById('btnQuickDev').addEventListener('click', () => {
  currentView = 'developer';
  renderView();
});

searchInput.addEventListener('input', e => {
  searchQuery = e.target.value;
  if (currentView !== 'store') currentView = 'store';
  renderView();
});

window.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== searchInput && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    searchInput.focus();
  }
});

// Load remote apps.json when served over HTTP/GitHub Pages; fall back cleanly offline
fetch('./apps.json', { cache: 'no-store' })
  .then(r => (r.ok ? r.json() : null))
  .then(data => {
    if (data && Array.isArray(data.apps)) {
      storeData = data;
      const liveCount = storeData.apps.filter(a => a.status === 'live').length;
      liveCountLabel.textContent = `${liveCount} Signed APKs Live`;
      renderView();
    }
  })
  .catch(() => {});

renderView();
