const MODAL_CONTENT = {
  about: {
    title: "About Om App Store & Lanbir Shah",
    html: `
      <div class="info-block">
        <h3>🇮🇳 Made in New Delhi, India</h3>
        <p class="detail-text">
          <strong>Om App Store</strong> is an open-source, community-first Android &amp; Android TV software repository created by <strong>Lanbir Shah</strong> — a Data Engineer living in New Delhi, India who loves building fast, zero-bloat tools for everyday living-room and mobile use.
        </p>
      </div>
      <div class="info-block">
        <h3>Why Two Separate Editions?</h3>
        <p class="detail-text">
          <strong>1. Open-Source Apps:</strong> Full-powered indie sideload APKs with complete TV conveniences (bundled retro NES catalogs, curated Hindi IPTV streams, quick web directories, and remote ADB helpers).<br/><br/>
          <strong>2. Play Store Apps:</strong> Strict Google-Play-compliant clean editions (<code>.apk</code> + signed <code>.aab</code> bundles) where any third-party media links, preloaded streams, or bundled ROMs are completely removed so every app passes store review cleanly.
        </p>
      </div>
      <div class="info-block">
        <h3>Developer Engineering Stack</h3>
        <p class="detail-text">
          Data Engineering pipelines (SQL, Python, Distributed Systems) paired with low-RAM Android TV engineering (Java, Kotlin, WebView Chromium optimization, C++ JNI libretro cores, Accessibility Services, and Leanback UI).
        </p>
      </div>
    `
  },
  contact: {
    title: "Contact Us & Community Support",
    html: `
      <div class="info-block">
        <h3>Developer Contact — Lanbir Shah (New Delhi, India)</h3>
        <p class="detail-text">
          Have a bug report, Android TV compatibility question, feature idea, or pull request? Reach out directly via the official GitHub repository below.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
          <a class="btn-install" href="https://github.com/lakhbeershah" target="_blank" rel="noopener">GitHub @lakhbeershah</a>
          <a class="btn-secondary" href="https://github.com/lakhbeershah/om-app-store/issues/new" target="_blank" rel="noopener">Open an Issue / Bug Report ↗</a>
        </div>
      </div>
      <div class="info-block">
        <h3>Quick Feedback Composer</h3>
        <p class="detail-text" style="margin-bottom:10px;">Write your feedback or app request below to open a pre-filled GitHub discussion/issue directly:</p>
        <form id="contactForm" class="review-form" style="margin:0; padding:12px;">
          <input id="fbTopic" type="text" placeholder="App name or subject (e.g. Om Browser on Xiaomi TV)" required />
          <textarea id="fbBody" rows="3" placeholder="Share feedback, TV model, or feature suggestion..." required></textarea>
          <div><button class="btn-install" type="submit">Send via GitHub Issues ↗</button></div>
        </form>
      </div>
    `
  },
  privacy: {
    title: "Privacy Policy — Om App Store & Apps Suite",
    html: `
      <p class="detail-text"><strong>Effective Date:</strong> December 5, 2026 · <strong>Controller:</strong> Lanbir Shah (New Delhi, India)</p>
      <div class="info-block">
        <h3>1. Zero Tracking &amp; Zero Telemetry Promise</h3>
        <p class="detail-text">
          None of the apps distributed on Om App Store (<strong>Om Launcher</strong>, <strong>Om Browser</strong>, <strong>Om File Manager</strong>, <strong>Cable TV</strong>, and <strong>GameBox</strong>) include advertising SDKs, analytics trackers, crash spies, or background behavioral profiling. No usage analytics leave your TV or phone.
        </p>
      </div>
      <div class="info-block">
        <h3>2. How Each App Handles Local Data &amp; Permissions</h3>
        <p class="detail-text">
          • <strong>Om Launcher:</strong> Accessibility Service (optional) only intercepts physical remote Home/Menu key events locally; Photo Screensaver fetches media solely from user-selected albums or local storage.<br/><br/>
          • <strong>Om Browser:</strong> Standard browsing cookies remain inside Android WebView locally. Private Vault PINs are salted + SHA-256 hashed inside isolated local SharedPreferences (<code>om_private_vault_prefs</code>) and never leave the device.<br/><br/>
          • <strong>Om File Manager:</strong> Storage / All-Files access &amp; local HTTP Wi-Fi Transfer work strictly on your local home Wi-Fi network to copy/install files.<br/><br/>
          • <strong>Cable TV:</strong> Favorites, EPG state, and custom M3U playlists (in Play Store edition) remain in local WebView storage.<br/><br/>
          • <strong>GameBox:</strong> Save states and gamepad configurations stay strictly offline on your device.
        </p>
      </div>
      <div class="info-block">
        <h3>3. Hosting, Downloads &amp; Verification</h3>
        <p class="detail-text">
          Om App Store is hosted statically on GitHub Pages with binary releases served directly via GitHub Releases CDN (<code>github.com/lakhbeershah/om-app-store</code>). Every APK and AAB includes a verifiable SHA-256 checksum. User-posted reviews on this site are stored locally inside your own browser (<code>localStorage</code>).
        </p>
      </div>
      <div class="info-block">
        <h3>4. Contact &amp; Data Concerns</h3>
        <p class="detail-text">
          Since no remote personal accounts or analytics servers exist, simply uninstalling an app or clearing app storage erases all local data permanently. Questions can be raised anytime at <code>github.com/lakhbeershah/om-app-store/issues</code>.
        </p>
      </div>
    `
  },
  terms: {
    title: "Terms of Use & Open-Source Notice",
    html: `
      <div class="info-block">
        <h3>Open-Source Software Notice</h3>
        <p class="detail-text">
          All software projects on Om App Store are indie creations built by Lanbir Shah for personal TV &amp; Android productivity. Source repositories and releases are signed using consistent developer certificates so upgrades preserve your local data cleanly.
        </p>
      </div>
      <div class="info-block">
        <h3>Open-Source vs Clean Play Store Editions</h3>
        <p class="detail-text">
          Use the <strong>Open-Source Apps</strong> tab when sideloading onto personal Android TV devices that rely on full community features. Use the <strong>Play Store Apps</strong> tab (<code>.apk</code> &amp; <code>.aab</code>) for stripped, store-policy-compliant builds with zero third-party stream links or bundled ROMs.
        </p>
      </div>
    `
  }
};

const APP_ICONS = {
  launcher: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="13" rx="2.5"/><path d="M8 20.5h8M12 17.5v3"/><path d="M6.5 9.5h5M6.5 13h11"/></svg>`,
  browser: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  files: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5A2 2 0 0 1 5 4.5h4.2l2 2H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11Z"/></svg>`,
  iptv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="m8.5 3 3.5 3 3.5-3M7 12h10"/></svg>`,
  gamepad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="4.5"/><path d="M7.5 10v4M5.5 12h4M15.5 11h.01M17.5 13h.01"/></svg>`
};

let storeData = { apps: [] };
let activeTab = 'opensource'; // strictly 2 tabs: 'opensource' | 'playstore'
let selectedAppId = null;
let searchText = '';
let featuresExpanded = false;

const mainContent = document.getElementById('mainContent');
const searchInput = document.getElementById('searchInput');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const infoModal = document.getElementById('infoModal');
const infoModalTitle = document.getElementById('infoModalTitle');
const infoModalBody = document.getElementById('infoModalBody');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('om_store_theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
  themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
}

applyTheme(localStorage.getItem('om_store_theme') || 'light');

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

function openInfoModal(type) {
  const data = MODAL_CONTENT[type];
  if (!data) return;
  infoModalTitle.textContent = data.title;
  infoModalBody.innerHTML = data.html;
  infoModal.hidden = false;

  const form = document.getElementById('contactForm');
  if (form) {
    form.onsubmit = e => {
      e.preventDefault();
      const topic = document.getElementById('fbTopic').value.trim();
      const body = document.getElementById('fbBody').value.trim();
      const url = `https://github.com/lakhbeershah/om-app-store/issues/new?title=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`;
      window.open(url, '_blank', 'noopener');
      showToast('Opening GitHub Issue...');
    };
  }
}

function renderAppList() {
  const isPlay = activeTab === 'playstore';
  const q = searchText.trim().toLowerCase();

  const list = storeData.apps.filter(app => {
    const ed = isPlay ? app.playstore : app.opensource;
    if (!ed) return false;
    if (!q) return true;
    return [app.name, ed.packageId, app.category, ed.shortDesc].some(v => v.toLowerCase().includes(q));
  });

  const title = isPlay ? 'Play Store Clean Apps (.APK + .AAB)' : 'Open-Source Apps (Direct APK)';
  const desc = isPlay
    ? 'Store-ready clean builds: zero preloaded IPTV streams, zero bundled ROMs, zero third-party streaming links — both APK & signed .AAB bundles included.'
    : 'Full-featured open-source TV & Mobile builds with direct APK downloads for sideloading.';

  mainContent.innerHTML = `
    <section class="edition-banner">
      <div>
        <h1>${title}</h1>
        <p>${desc}</p>
      </div>
      <span class="edition-pill">${list.length} Apps Ready</span>
    </section>

    ${list.length ? `
      <div class="store-list">
        ${list.map((app, i) => {
          const ed = isPlay ? app.playstore : app.opensource;
          return `
            <article class="app-row" data-app-id="${app.id}" tabindex="0">
              <div class="row-rank">${i + 1}</div>
              <div class="app-icon-3d" style="background:linear-gradient(145deg, ${app.gradStart}, ${app.gradEnd});">
                ${APP_ICONS[app.iconType] || APP_ICONS.launcher}
              </div>
              <div class="row-body">
                <div class="row-title-line">
                  <span class="row-title">${app.name}</span>
                  <span class="row-pkg">${ed.packageId}</span>
                </div>
                <div class="row-short">${ed.shortDesc}</div>
                <div class="row-meta">
                  <span>${app.category}</span>
                  <span>·</span>
                  <span>v${ed.version}</span>
                  <span>·</span>
                  <span>${ed.apkSize} APK${isPlay && ed.aabSize ? ` · ${ed.aabSize} AAB` : ''}</span>
                  <span>·</span>
                  <span class="star-inline">${app.rating} ★</span>
                </div>
              </div>
              <div class="row-actions">
                <a class="btn-install" href="${ed.apkUrl}" download onclick="event.stopPropagation()">${isPlay ? 'Install APK' : 'Download APK'}</a>
                ${isPlay && ed.aabUrl ? `<a class="btn-secondary" href="${ed.aabUrl}" download onclick="event.stopPropagation()">.AAB</a>` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    ` : `<div class="detail-card"><p class="detail-text">No apps match "${searchText}".</p></div>`}
  `;

  mainContent.querySelectorAll('[data-app-id]').forEach(row => {
    row.addEventListener('click', () => {
      selectedAppId = row.dataset.appId;
      featuresExpanded = false;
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

  const isPlay = activeTab === 'playstore';
  const ed = isPlay ? app.playstore : app.opensource;
  const allReviews = [...getLocalReviews(app.id), ...(app.reviews || [])];

  mainContent.innerHTML = `
    <div style="margin-bottom:14px;">
      <button id="btnBackToList" class="btn-secondary" type="button">← Back to ${isPlay ? 'Play Store Apps' : 'Open-Source Apps'}</button>
    </div>

    <div class="detail-card">
      <section class="detail-hero">
        <div class="app-icon-3d detail-icon" style="background:linear-gradient(145deg, ${app.gradStart}, ${app.gradEnd});">
          ${APP_ICONS[app.iconType] || APP_ICONS.launcher}
        </div>
        <div>
          <h1 class="detail-title">${app.name}</h1>
          <div class="detail-dev-row">
            <button id="btnDetailDev" class="detail-dev" type="button">Lanbir Shah · 🇮🇳 Made in Delhi</button>
            <span class="edition-tag">${isPlay ? 'Clean Play Store Edition' : 'Open-Source Full Edition'}</span>
          </div>
          <div class="detail-pkg">${ed.packageId} · v${ed.version} (build ${ed.versionCode})</div>
        </div>
      </section>

      <section class="detail-stats">
        <div>
          <div class="stat-val">${app.rating} ★</div>
          <div class="stat-lbl">${allReviews.length} reviews</div>
        </div>
        <div>
          <div class="stat-val">${ed.apkSize}</div>
          <div class="stat-lbl">APK Size</div>
        </div>
        <div>
          <div class="stat-val">${ed.minSdk}</div>
          <div class="stat-lbl">Minimum OS</div>
        </div>
        <div>
          <div class="stat-val">${ed.targetSdk}</div>
          <div class="stat-lbl">Target SDK</div>
        </div>
      </section>

      <div class="detail-actions">
        <a class="btn-install" href="${ed.apkUrl}" download>${isPlay ? `Install APK (${ed.apkSize})` : `Download APK (${ed.apkSize})`}</a>
        ${isPlay && ed.aabUrl ? `<a class="btn-secondary" href="${ed.aabUrl}" download>Play Store Bundle (.AAB · ${ed.aabSize})</a>` : ''}
      </div>

      ${app.screenshots && app.screenshots.length ? `
        <section class="detail-section">
          <h2>Screenshots</h2>
          <div class="shots-strip">
            ${app.screenshots.map(s => `
              <div class="shot-card" data-shot="${s.src}">
                <img src="${s.src}" alt="${s.caption}" />
                <div class="shot-cap">${s.caption}</div>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <section class="detail-section">
        <h2>About &amp; Features Summary</h2>
        <p class="detail-text" style="margin-bottom:12px;">${ed.about}</p>
        <ul class="bullet-list">
          ${ed.summaryBullets.map(b => `<li>${b}</li>`).join('')}
        </ul>

        <button id="btnExpandFeatures" class="btn-secondary expand-btn" type="button" aria-expanded="${featuresExpanded}">
          <span>${featuresExpanded ? 'Hide Full Detailed Features ▴' : 'Expand Full Features & Functionalities ▾'}</span>
        </button>

        <div id="expandedFeaturesBox" class="expanded-box" ${featuresExpanded ? '' : 'hidden'}>
          ${app.detailedFunctions.map(fn => `
            <div class="func-item">
              <h3>${fn.title}</h3>
              <p>${fn.desc}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="detail-section">
        <h2>What's New &amp; Permissions</h2>
        <ul class="bullet-list" style="margin-bottom:12px;">
          ${ed.changelog.map(c => `<li>${c}</li>`).join('')}
        </ul>
        <p class="detail-text"><strong>Permissions:</strong> ${app.permissions.join(' · ')}</p>
      </section>

      <section class="detail-section">
        <h2>Verified Checksums (SHA-256)</h2>
        <div class="checksum-box" style="margin-bottom:10px;">
          <div>
            <div style="font-size:11px; font-weight:700; margin-bottom:2px;">APK SHA-256</div>
            <span class="checksum-hash">${ed.apkSha256}</span>
          </div>
          <button class="btn-secondary copy-hash-btn" data-hash="${ed.apkSha256}" type="button">Copy</button>
        </div>
        ${isPlay && ed.aabSha256 ? `
          <div class="checksum-box">
            <div>
              <div style="font-size:11px; font-weight:700; margin-bottom:2px;">Play Store .AAB SHA-256</div>
              <span class="checksum-hash">${ed.aabSha256}</span>
            </div>
            <button class="btn-secondary copy-hash-btn" data-hash="${ed.aabSha256}" type="button">Copy</button>
          </div>
        ` : ''}
      </section>

      <section class="detail-section" style="margin-bottom:0;">
        <h2>Ratings &amp; Reviews</h2>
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
          <textarea id="revText" rows="2" placeholder="Share your experience with ${app.name}..." required></textarea>
          <div><button class="btn-install" type="submit">Post Review</button></div>
        </form>

        <div>
          ${allReviews.map(r => `
            <div class="review-item">
              <div class="review-head">
                <span style="font-weight:700;">${r.author} <span class="star-inline">${starsStr(r.stars)}</span></span>
                <span style="color:var(--text-muted); font-size:12px;">${r.date}</span>
              </div>
              <p class="detail-text">${r.text}</p>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;

  document.getElementById('btnBackToList').onclick = () => {
    selectedAppId = null;
    render();
  };
  document.getElementById('btnDetailDev').onclick = () => openInfoModal('about');

  const expandBtn = document.getElementById('btnExpandFeatures');
  const expandBox = document.getElementById('expandedFeaturesBox');
  expandBtn.onclick = () => {
    featuresExpanded = !featuresExpanded;
    expandBox.hidden = !featuresExpanded;
    expandBtn.setAttribute('aria-expanded', String(featuresExpanded));
    expandBtn.querySelector('span').textContent = featuresExpanded
      ? 'Hide Full Detailed Features ▴'
      : 'Expand Full Features & Functionalities ▾';
  };

  mainContent.querySelectorAll('.copy-hash-btn').forEach(btn => {
    btn.onclick = () => {
      navigator.clipboard?.writeText(btn.dataset.hash).then(() => showToast('SHA-256 copied'));
    };
  });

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
    showToast('Review posted');
    renderAppDetail(app.id);
  };
}

function render() {
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === activeTab);
  });
  if (selectedAppId) {
    renderAppDetail(selectedAppId);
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
  activeTab = 'opensource';
  selectedAppId = null;
  searchText = '';
  searchInput.value = '';
  render();
});

searchInput.addEventListener('input', e => {
  searchText = e.target.value;
  selectedAppId = null;
  render();
});

window.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== searchInput
      && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    searchInput.focus();
  }
  if (e.key === 'Escape') {
    if (!infoModal.hidden) infoModal.hidden = true;
    if (!lightbox.hidden) lightbox.hidden = true;
  }
});

document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => openInfoModal(btn.dataset.modal));
});

document.getElementById('infoModalClose').onclick = () => { infoModal.hidden = true; };
infoModal.onclick = e => { if (e.target === infoModal) infoModal.hidden = true; };
document.getElementById('lightboxClose').onclick = () => { lightbox.hidden = true; };
lightbox.onclick = e => { if (e.target === lightbox) lightbox.hidden = true; };

fetch('./apps.json', { cache: 'no-store' })
  .then(r => r.json())
  .then(data => {
    if (data && Array.isArray(data.apps)) {
      storeData = data;
      render();
    }
  })
  .catch(() => {
    mainContent.innerHTML = `<div class="detail-card"><p class="detail-text">Unable to load app catalog.</p></div>`;
  });
