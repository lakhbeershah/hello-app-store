(() => {
  'use strict';

  const state = {
    catalog: null,
    query: '',
    focusedAppId: null,
    etag: null,
    lastRaw: '',
    media: [],
    lbIndex: 0,
  };

  const els = {
    grid: document.getElementById('appsGrid'),
    rowArrowLeft: document.getElementById('rowArrowLeft'),
    rowArrowRight: document.getElementById('rowArrowRight'),
    previewCard: document.getElementById('focusPreviewCard'),
    empty: document.getElementById('emptyState'),
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    topStoreApkPill: document.getElementById('topStoreApkPill'),
    topStoreApkLabel: document.getElementById('topStoreApkLabel'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchDrawer: document.getElementById('searchDrawer'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIconSun: document.getElementById('themeIconSun'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    detailModal: document.getElementById('detailModal'),
    detailIcon: document.getElementById('detailIcon'),
    detailTitle: document.getElementById('detailTitle'),
    detailSub: document.getElementById('detailSub'),
    detailPrimaryActions: document.getElementById('detailPrimaryActions'),
    detailBody: document.getElementById('detailBody'),
    closeDetailBtn: document.getElementById('closeDetailBtn'),
    lightboxModal: document.getElementById('lightboxModal'),
    lightboxStage: document.getElementById('lightboxStage'),
    lightboxCounter: document.getElementById('lightboxCounter'),
    lightboxCap: document.getElementById('lightboxCap'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxVideo: document.getElementById('lightboxVideo'),
    lbPrevBtn: document.getElementById('lbPrevBtn'),
    lbNextBtn: document.getElementById('lbNextBtn'),
    closeLightboxBtn: document.getElementById('closeLightboxBtn'),
    lightboxDots: document.getElementById('lightboxDots'),
    legalModal: document.getElementById('legalModal'),
    legalTitle: document.getElementById('legalTitle'),
    legalBody: document.getElementById('legalBody'),
    closeLegalBtn: document.getElementById('closeLegalBtn'),
    toast: document.getElementById('toast'),
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDuration(sec) {
    const total = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { els.toast.hidden = true; }, 2200);
  }

  const APP_ICONS = {
    'hello-app-store': 'assets/icons/hello-app-store.png?v=612251250',
    'hello-tv-launcher': 'assets/icons/hello-tv-launcher.png?v=61272',
    'hello-tv-browser': 'assets/icons/hello-tv-browser.png?v=61272',
    'hello-tv-file-manager': 'assets/icons/hello-file-manager.png?v=61272',
    'hello-tv': 'assets/icons/hello-tv.png?v=61272',
    'hello-gamebox': 'assets/icons/hello-gamebox.png?v=612210954',
    'hello-duplicate-remover': 'assets/icons/hello-duplicate-remover.png?v=612101535',
    'hello-tube': 'assets/icons/hello-tube.png?v=612201715',
    'hello-wardrobe': 'assets/icons/hello-wardrobe.png?v=612241650',
    'hello-file-opener': 'assets/icons/hello-file-opener.png?v=612251240',
    'hello-orientation': 'assets/icons/hello-orientation.png?v=612250050',
    'hello-media-studio': 'assets/icons/hello-media-studio.png?v=612251115',
    'hello-doc-scanner': 'assets/icons/hello-doc-scanner.png?v=612251115',
    'smarttube': 'assets/icons/smarttube.png?v=3299',
  };

  function svgIcon(pathD, size = 14, fill = 'currentColor', stroke = false) {
    return stroke
      ? `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${fill}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;" aria-hidden="true">${pathD}</svg>`
      : `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" style="vertical-align:-2px;" aria-hidden="true">${pathD}</svg>`;
  }
  const ICO_STAR = svgIcon('<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>', 13);
  const ICO_DL = svgIcon('<path d="M5 20h14v-2H5v2zm7-18v10.17l3.59-3.58L17 10l-5 5-5-5 1.41-1.41L11 12.17V2h1z"/>', 15);
  const ICO_WEB = svgIcon('<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18"/>', 15, 'currentColor', true);
  const ICO_PLAY = svgIcon('<path d="M8 5v14l11-7z"/>', 14);
  const ICO_PREV = svgIcon('<path d="M15 18l-6-6 6-6"/>', 16, 'currentColor', true);
  const ICO_NEXT = svgIcon('<path d="M9 18l6-6-6-6"/>', 16, 'currentColor', true);
  const ICO_CHEV_DOWN = svgIcon('<path d="M6 9l6 6 6-6"/>', 14, 'currentColor', true);
  const ICO_CHECK = svgIcon('<path d="M20 6L9 17l-5-5"/>', 14, 'currentColor', true);

  function appIconUrl(app) {
    return app?.iconUrl || APP_ICONS[app?.id] || '';
  }

  function primaryEdition(app) {
    return app.opensource || app.playstore;
  }

  function filteredApps() {
    const apps = (state.catalog?.apps || []).filter((a) => a.id !== 'hello-app-store');
    const q = state.query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter((a) => {
      const ed = primaryEdition(a);
      return `${a.name} ${a.category} ${ed?.shortDesc || ''}`.toLowerCase().includes(q);
    });
  }

  function renderPreviewBox(app) {
    if (!app) {
      els.previewCard.hidden = true;
      els.previewCard.innerHTML = '';
      return;
    }
    const ed = primaryEdition(app);
    const iconSrc = appIconUrl(app);
    const feats = (app.detailedFunctions || []).length
      ? app.detailedFunctions.map((f) => ({ t: f.title, d: f.desc }))
      : (ed?.summaryBullets || []).map((b, i) => ({ t: `Feature ${i + 1}`, d: b }));

    document.documentElement.style.setProperty('--ambient-tint', `${app.gradStart || '#10B981'}26`);
    els.previewCard.style.setProperty('--focus-glow', `${app.gradStart || '#10B981'}24`);
    els.previewCard.hidden = false;
    els.previewCard.innerHTML = `
      <div class="focus-preview-head">
        <div class="focus-preview-left">
          ${iconSrc ? `<img class="focus-preview-icon" src="${esc(iconSrc)}" alt="${esc(app.name)}" />` : ''}
          <div style="min-width:0;flex:1;">
            <div class="focus-title-row">
              <span class="focus-title">${esc(app.name)}</span>
              <span class="focus-size-tag">${esc(ed?.apkSize || '')}</span>
              <span class="focus-cat-tag">· ${esc(app.category)}</span>
            </div>
            <div class="focus-oneliner">${esc(ed?.shortDesc || ed?.about || '')}</div>
          </div>
        </div>
      </div>
      ${feats.length ? `
        <div class="preview-features-grid">
          ${feats.map((f) => `
            <div class="pf-item">
              <span class="pf-dot">•</span>
              <div><strong>${esc(f.t)}:</strong> ${esc(f.d)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function updateRowArrows(list) {
    if (!els.rowArrowLeft || !els.rowArrowRight) return;
    if (!list || list.length <= 1 || window.innerWidth <= 720) {
      els.rowArrowLeft.hidden = true;
      els.rowArrowRight.hidden = true;
      return;
    }
    const idx = Math.max(0, list.findIndex((a) => a.id === state.focusedAppId));
    els.rowArrowLeft.hidden = !(idx > 0 || els.grid.scrollLeft > 8);
    els.rowArrowRight.hidden = !(idx < list.length - 1 || (els.grid.scrollLeft + els.grid.clientWidth) < (els.grid.scrollWidth - 8));
  }

  function render() {
    const list = filteredApps();
    if (!list.length) {
      els.grid.innerHTML = '';
      els.previewCard.hidden = true;
      els.empty.hidden = false;
      updateRowArrows([]);
      return;
    }
    els.empty.hidden = true;

    if (!list.some((a) => a.id === state.focusedAppId)) {
      state.focusedAppId = list[0].id;
    }

    els.grid.innerHTML = list.map((app) => {
      const ed = primaryEdition(app);
      const iconSrc = appIconUrl(app);
      const isFoc = app.id === state.focusedAppId;
      return `
        <button type="button" class="app-tile tv-focusable ${isFoc ? 'is-focused' : ''}" data-action="detail" data-id="${esc(app.id)}">
          <span class="tile-status-dot">Get</span>
          <div class="tile-icon-box">
            ${iconSrc ? `<img src="${esc(iconSrc)}" alt="${esc(app.name)}" />` : ''}
          </div>
          <h2 class="tile-name">${esc(app.name)}</h2>
          <div class="tile-meta-mini">${ICO_STAR} ${esc(app.rating || '4.9')} · ${esc(ed?.apkSize || '')}</div>
        </button>
      `;
    }).join('');

    const focused = list.find((a) => a.id === state.focusedAppId) || list[0];
    renderPreviewBox(focused);
    updateRowArrows(list);
  }

  function buildAppMediaList(app) {
    const items = [];
    if (app.promoVideo?.mp4Url) {
      items.push({
        kind: 'video',
        mp4Url: app.promoVideo.mp4Url,
        posterUrl: app.promoVideo.posterUrl || 'assets/launcher-reel-poster.jpg',
        duration: formatDuration(app.promoVideo.durationSec || 37),
        caption: app.promoVideo.title || `${app.name} Launch Reel`,
      });
    }
    (app.screenshots || []).forEach((s) => {
      items.push({ kind: 'image', src: s.src, caption: s.caption || 'Preview' });
    });
    return items;
  }

  function renderLightbox() {
    if (!state.media.length) {
      closeLightbox();
      return;
    }
    const item = state.media[state.lbIndex];
    els.lightboxCounter.textContent = `${state.lbIndex + 1} / ${state.media.length}`;
    els.lightboxCap.textContent = item.caption || 'Preview';
    if (item.kind === 'video') {
      els.lightboxImg.hidden = true;
      els.lightboxVideo.hidden = false;
      els.lightboxVideo.poster = item.posterUrl || '';
      if (els.lightboxVideo.getAttribute('src') !== item.mp4Url) {
        els.lightboxVideo.src = item.mp4Url;
      }
    } else {
      els.lightboxVideo.pause();
      els.lightboxVideo.hidden = true;
      els.lightboxImg.hidden = false;
      els.lightboxImg.src = item.src;
    }
    els.lightboxDots.innerHTML = state.media.map((_, i) => `
      <button type="button" class="lb-dot ${i === state.lbIndex ? 'active' : ''}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>
    `).join('');
  }

  function openLightbox(mediaList, startIdx) {
    if (!mediaList.length) return;
    state.media = mediaList;
    state.lbIndex = Math.max(0, Math.min(startIdx, mediaList.length - 1));
    els.lightboxModal.hidden = false;
    renderLightbox();
  }

  function closeLightbox() {
    els.lightboxVideo.pause();
    els.lightboxVideo.removeAttribute('src');
    els.lightboxModal.hidden = true;
  }

  function jumpMedia(delta) {
    if (!state.media.length) return;
    state.lbIndex = (state.lbIndex + delta + state.media.length) % state.media.length;
    renderLightbox();
  }

  function openDetail(appId) {
    const app = (state.catalog?.apps || []).find((x) => x.id === appId);
    if (!app) return;
    const ed = primaryEdition(app);
    const iconSrc = appIconUrl(app);
    const mediaList = buildAppMediaList(app);

    els.detailIcon.innerHTML = iconSrc ? `<img src="${esc(iconSrc)}" alt="${esc(app.name)}" />` : '';
    els.detailTitle.textContent = app.name;
    els.detailSub.innerHTML = `
      <span class="latest-pill">Latest v${esc(ed?.version || '')}</span>
      <span>${esc(app.category)}</span>
      <span>${ICO_STAR} ${esc(app.rating || '4.9')}</span>
      <span>${esc(ed?.apkSize || '')}</span>
      <span>TV &amp; Phone</span>
    `;
    const webAction = app.webAppUrl
      ? `<a class="btn-secondary-dl tv-focusable" style="margin-left:10px;background:var(--surface-elev);color:var(--text);padding:11px 18px;border-radius:12px;text-decoration:none;font-weight:700;display:inline-flex;align-items:center;gap:6px;" href="${esc(app.webAppUrl)}" target="_blank" rel="noopener">${ICO_WEB}<span>Open Web App</span></a>`
      : '';
    els.detailPrimaryActions.innerHTML = `
      <a class="btn-primary-dl tv-focusable" href="${esc(ed?.apkUrl || '#')}" download>
        <span style="display:inline-flex;align-items:center;gap:6px;">${ICO_DL}<span>Download APK (${esc(ed?.apkSize || '')})</span></span>
      </a>
      ${webAction}
    `;
    els.detailModal.dataset.openAppId = app.id;

    const hasVideo = mediaList.some((m) => m.kind === 'video');
    const mediaHeading = hasVideo ? 'Video &amp; Photos' : 'Photos';
    const mediaBlock = mediaList.length ? `
      <div class="detail-section">
        <div class="detail-section-head">
          <h3>${mediaHeading}</h3>
          <div class="scroll-arrows">
            <button type="button" class="mini-arrow tv-focusable" id="mediaScrollLeft" aria-label="Scroll left">${ICO_PREV}</button>
            <button type="button" class="mini-arrow tv-focusable" id="mediaScrollRight" aria-label="Scroll right">${ICO_NEXT}</button>
          </div>
        </div>
        <div class="shots-row" id="detailShotsRow">
          ${mediaList.map((m, idx) => {
            if (m.kind === 'video') {
              return `
                <button type="button" class="shot-thumb tv-focusable" data-media-idx="${idx}">
                  <span class="video-dur-pill">${ICO_PLAY} ${esc(m.duration)}</span>
                  <span class="video-play-badge">${ICO_PLAY}</span>
                  <img src="${esc(m.posterUrl)}" alt="${esc(m.caption)}" loading="lazy" />
                  <span>${esc(m.caption)}</span>
                </button>
              `;
            }
            return `
              <button type="button" class="shot-thumb${/dup-/i.test(m.src || '') ? ' is-portrait' : ''} tv-focusable" data-media-idx="${idx}">
                <img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" />
                <span>${esc(m.caption)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const summaryBulletsHtml = (ed?.summaryBullets || []).length ? `
      <ul class="summary-list">
        ${ed.summaryBullets.map((b) => `<li>${esc(b)}</li>`).join('')}
      </ul>
    ` : '';

    const latestNotes = (ed?.changelog || []).slice(0, 2);
    const vHist = app.versionHistory || [];
    const historyBlock = `
      <div class="detail-section">
        <details class="history-details">
          <summary>
            <div>
              <h3 style="margin-bottom:4px;">What's New · v${esc(ed?.version || '')}</h3>
              ${latestNotes.map((n) => `<div style="font-size:0.84rem;color:var(--text-muted);">• ${esc(n)}</div>`).join('')}
            </div>
            ${vHist.length ? `<span style="font-size:0.78rem;color:var(--accent);font-weight:800;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;">History (${vHist.length}) ${ICO_CHEV_DOWN}</span>` : ''}
          </summary>
          ${vHist.length ? `
            <div class="history-list">
              ${vHist.map((vh, i) => `
                <div class="history-card ${i === 0 ? 'latest' : ''}">
                  <div class="history-head">
                    <span class="history-title">v${esc(vh.version)} ${i === 0 ? '· Latest' : ''}</span>
                    <span style="color:var(--text-soft);">${esc(vh.releaseDate || '')}</span>
                  </div>
                  ${(vh.changes || []).length ? `<ul>${vh.changes.slice(0, 2).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </details>
      </div>
    `;

    els.detailBody.innerHTML = `
      ${mediaBlock}
      <div class="detail-section">
        <div class="detail-section-head">
          <h3>About this app</h3>
          <span style="font-size:0.76rem;color:var(--accent);font-weight:800;display:inline-flex;align-items:center;gap:4px;">${ICO_CHECK} ${app.upstreamGithub?.repo ? 'GitHub Release · Verified' : 'Verified Safe'}</span>
        </div>
        <p style="margin:0;color:var(--text-muted);font-size:0.88rem;">${esc(ed?.about || ed?.shortDesc || '')}</p>
        ${summaryBulletsHtml}
      </div>
      ${historyBlock}
    `;

    els.detailBody.scrollTop = 0;
    const scroller = els.detailBody.querySelector('#detailShotsRow');
    els.detailBody.querySelector('#mediaScrollLeft')?.addEventListener('click', () => scroller?.scrollBy({ left: -260, behavior: 'smooth' }));
    els.detailBody.querySelector('#mediaScrollRight')?.addEventListener('click', () => scroller?.scrollBy({ left: 260, behavior: 'smooth' }));

    els.detailBody.querySelectorAll('.shot-thumb').forEach((btn) => {
      const img = btn.querySelector('img');
      if (img && btn.dataset.mediaIdx !== undefined) {
        img.addEventListener('load', () => {
          if (img.naturalWidth > 0 && img.naturalHeight > 0 && !btn.querySelector('.video-play-badge')) {
            btn.classList.toggle('is-portrait', img.naturalHeight > img.naturalWidth);
          }
        }, { once: true });
      }
      btn.addEventListener('click', () => openLightbox(mediaList, Number(btn.dataset.mediaIdx || 0)));
    });

    els.detailModal.hidden = false;
  }

  function goHome() {
    closeLightbox();
    delete els.detailModal.dataset.openAppId;
    els.detailModal.hidden = true;
    els.legalModal.hidden = true;
    state.query = '';
    els.searchInput.value = '';
    els.searchDrawer.hidden = true;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openLegal(type) {
    const su = state.catalog?.storeSelfUpdate;
    const map = {
      about: {
        title: 'About Hello App Store',
        html: `<p><strong>Hello App Store ${su ? `v${esc(su.versionName)}` : ''}</strong> by Lakhbeer Shah delivers fast, verified Android TV &amp; Phone apps with automatic updates and zero sign-in clutter.</p>`,
      },
      privacy: {
        title: 'Privacy Policy',
        html: '<p>Hello App Store collects zero analytics, zero ads, and requires no login.</p>',
      },
      terms: {
        title: 'Verified Safety',
        html: '<p>Every app download is verified automatically by the store before installation.</p>',
      },
    };
    const item = map[type] || map.about;
    els.legalTitle.textContent = item.title;
    els.legalBody.innerHTML = item.html;
    els.legalModal.hidden = false;
  }

  function parseSemverTuple(ver) {
    return String(ver || '')
      .trim()
      .replace(/^v/i, '')
      .split(/[.\-_]/)
      .map((s) => parseInt(s.replace(/[^0-9].*$/, ''), 10))
      .filter((n) => !Number.isNaN(n));
  }

  function compareSemver(a, b) {
    const ta = parseSemverTuple(a);
    const tb = parseSemverTuple(b);
    const len = Math.max(ta.length, tb.length);
    for (let i = 0; i < len; i += 1) {
      const va = ta[i] ?? 0;
      const vb = tb[i] ?? 0;
      if (va !== vb) return va > vb ? 1 : -1;
    }
    return 0;
  }

  function cleanUpstreamNotes(body) {
    const notes = [];
    for (const raw of String(body || '').split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('##') || /virustotal/i.test(line)) break;
      if (line.startsWith('|') || /downloader code:|f-droid/i.test(line)) continue;
      const clean = line
        .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/^[-*•+\s]+/, '')
        .replace(/\*\*/g, '')
        .replace(/`/g, '')
        .trim();
      if (clean.length >= 3) notes.push(clean);
      if (notes.length >= 5) break;
    }
    return notes;
  }

  function mergeUpstreamReleaseIntoApp(app, rel) {
    const cfg = app?.upstreamGithub;
    const ed = app?.opensource;
    if (!cfg || !ed || !rel || rel.draft) return false;
    if (rel.prerelease && !cfg.includePrerelease) return false;
    const verMatch = String(rel.tag_name || '').match(/(\d+(?:\.\d+)+)/) || String(rel.name || '').match(/(\d+(?:\.\d+)+)/);
    if (!verMatch) return false;
    const liveVer = verMatch[1];
    if (compareSemver(liveVer, ed.version) <= 0) return false;

    const assets = rel.assets || [];
    const prefix = (cfg.assetPrefix || '').toLowerCase();
    const suffix = (cfg.assetSuffix || '_universal.apk').toLowerCase();
    const matched = assets.find((a) => {
      const n = String(a.name || '').toLowerCase();
      return (!prefix || n.startsWith(prefix)) && n.endsWith(suffix);
    }) || assets.find((a) => String(a.name || '').toLowerCase().endsWith('.apk'));
    if (!matched?.browser_download_url) return false;

    const mb = matched.size > 0 ? `${(matched.size / (1024 * 1024)).toFixed(1)} MB` : ed.apkSize;
    const sha = String(matched.digest || '').split(':').pop().toUpperCase();
    const notes = cleanUpstreamNotes(rel.body);
    const finalNotes = notes.length ? notes : [`Upstream GitHub release v${liveVer}.`];

    ed.version = liveVer;
    ed.apkUrl = matched.browser_download_url;
    ed.apkSize = mb;
    if (sha.length === 64) ed.apkSha256 = sha;
    const prevNotes = (ed.changelog || []).filter((n) => !n.startsWith(`v${liveVer}:`));
    ed.changelog = [`v${liveVer}: ${finalNotes[0]}`, ...finalNotes.slice(1), ...prevNotes.slice(0, 4)];

    const oldHist = (app.versionHistory || []).filter((h) => h.version !== liveVer);
    app.versionHistory = [{
      version: liveVer,
      versionCode: ed.versionCode || 0,
      releaseDate: String(rel.published_at || '').slice(0, 10) || 'GitHub Latest',
      apkFileName: matched.name || `${app.id}-${liveVer}.apk`,
      apkSize: mb,
      apkSha256: sha,
      apkUrl: matched.browser_download_url,
      changes: finalNotes.slice(0, 3),
    }, ...oldHist.slice(0, 6)];
    return true;
  }

  async function syncUpstreamApps(force = false) {
    const apps = (state.catalog?.apps || []).filter((a) => a.upstreamGithub?.repo);
    if (!apps.length) return;
    const now = Date.now();
    const COOLDOWN_MS = 15 * 60 * 1000;
    let changed = false;

    await Promise.all(apps.map(async (app) => {
      const cfg = app.upstreamGithub;
      const cacheKey = `hello_upstream_${app.id}`;
      let cached = null;
      try { cached = JSON.parse(localStorage.getItem(cacheKey) || 'null'); } catch (_) {}

      if (cached?.release && mergeUpstreamReleaseIntoApp(app, cached.release)) {
        changed = true;
      }
      if (!force && cached?.ts && (now - cached.ts) < COOLDOWN_MS) return;

      const apiUrl = cfg.includePrerelease
        ? `https://api.github.com/repos/${cfg.repo}/releases?per_page=1`
        : `https://api.github.com/repos/${cfg.repo}/releases/latest`;
      const headers = { Accept: 'application/vnd.github+json' };
      if (cached?.etag) headers['If-None-Match'] = cached.etag;

      try {
        const res = await fetch(apiUrl, { headers });
        if (res.status === 304) {
          try { localStorage.setItem(cacheKey, JSON.stringify({ ts: now, etag: cached?.etag || '', release: cached?.release || null })); } catch (_) {}
          return;
        }
        if (!res.ok) return;
        const raw = await res.json();
        const rel = Array.isArray(raw) ? raw[0] : raw;
        const nextEtag = res.headers.get('ETag') || '';
        try { localStorage.setItem(cacheKey, JSON.stringify({ ts: now, etag: nextEtag, release: rel })); } catch (_) {}
        if (mergeUpstreamReleaseIntoApp(app, rel)) changed = true;
      } catch (_) {}
    }));

    if (changed) {
      render();
      if (!els.detailModal.hidden && els.detailModal.dataset.openAppId) {
        openDetail(els.detailModal.dataset.openAppId);
      }
    }
  }

  async function loadCatalog(force = false) {
    try {
      const headers = {};
      if (!force && state.etag) headers['If-None-Match'] = state.etag;
      const res = await fetch(`apps.json${force ? `?t=${Date.now()}` : ''}`, {
        cache: force ? 'no-store' : 'no-cache',
        headers,
      });
      if (res.status === 304) {
        syncUpstreamApps(force);
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const nextEtag = res.headers.get('ETag');
      if (nextEtag) state.etag = nextEtag;
      const raw = await res.text();
      if (raw === state.lastRaw) {
        syncUpstreamApps(force);
        return;
      }
      state.lastRaw = raw;
      state.catalog = JSON.parse(raw);
      if (state.catalog?.storeSelfUpdate) {
        const su = state.catalog.storeSelfUpdate;
        els.topStoreApkPill.href = su.apkUrl || els.topStoreApkPill.href;
        els.topStoreApkLabel.innerHTML = `<span class="hide-sm">Get </span>Store APK<span class="hide-sm"> · ${esc(su.apkSize || '')}</span>`;
      }
      render();
      syncUpstreamApps(force);
    } catch (err) {
      showToast(`Load error: ${err.message}`);
    }
  }

  function applyTheme(mode) {
    const m = mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', m);
    if (els.themeIconSun && els.themeIconMoon) {
      els.themeIconSun.hidden = m === 'light';
      els.themeIconMoon.hidden = m === 'dark';
    }
    try { localStorage.setItem('hello_store_theme', m); } catch (_) {}
    return m;
  }

  let curTheme = 'dark';
  try { curTheme = localStorage.getItem('hello_store_theme') || 'dark'; } catch (_) {}
  curTheme = applyTheme(curTheme);

  els.themeToggleBtn.addEventListener('click', () => {
    curTheme = applyTheme(curTheme === 'dark' ? 'light' : 'dark');
    showToast(curTheme === 'light' ? 'Light Mode' : 'Dark Mode');
  });

  els.brandHomeBtn.addEventListener('click', goHome);

  els.searchToggleBtn.addEventListener('click', () => {
    if (!els.detailModal.hidden || !els.legalModal.hidden) goHome();
    els.searchDrawer.hidden = !els.searchDrawer.hidden;
    if (!els.searchDrawer.hidden) els.searchInput.focus();
  });

  els.searchInput.addEventListener('input', () => {
    state.query = els.searchInput.value;
    render();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.query = '';
    els.searchInput.value = '';
    els.searchDrawer.hidden = true;
    render();
  });

  els.grid.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const tile = e.target.closest('.app-tile[data-id]');
    if (!tile || state.focusedAppId === tile.dataset.id) return;
    state.focusedAppId = tile.dataset.id;
    els.grid.querySelectorAll('.app-tile').forEach((n) => n.classList.toggle('is-focused', n === tile));
    const list = filteredApps();
    const app = list.find((a) => a.id === state.focusedAppId);
    renderPreviewBox(app);
    updateRowArrows(list);
  });

  els.grid.addEventListener('scroll', () => updateRowArrows(filteredApps()), { passive: true });

  els.grid.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-id]');
    if (!tile) return;
    state.focusedAppId = tile.dataset.id;
    openDetail(tile.dataset.id);
  });

  els.closeDetailBtn.addEventListener('click', () => { els.detailModal.hidden = true; });
  els.closeLegalBtn.addEventListener('click', () => { els.legalModal.hidden = true; });
  els.closeLightboxBtn.addEventListener('click', closeLightbox);
  els.lbPrevBtn.addEventListener('click', () => jumpMedia(-1));
  els.lbNextBtn.addEventListener('click', () => jumpMedia(1));
  els.lightboxDots.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot]');
    if (!dot) return;
    state.lbIndex = Number(dot.dataset.dot);
    renderLightbox();
  });

  // Touch Swipe inside Lightbox
  let touchStartX = 0;
  els.lightboxStage.addEventListener('pointerdown', (e) => { touchStartX = e.clientX; });
  els.lightboxStage.addEventListener('pointerup', (e) => {
    const dx = e.clientX - touchStartX;
    if (Math.abs(dx) > 40) jumpMedia(dx < 0 ? 1 : -1);
  });

  [els.detailModal, els.legalModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => openLegal(btn.dataset.legal));
  });

  document.addEventListener('keydown', (e) => {
    if (!els.lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); jumpMedia(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); jumpMedia(1); }
      if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); closeLightbox(); }
      return;
    }
    if (e.key === 'Escape') {
      if (!els.detailModal.hidden) { e.preventDefault(); els.detailModal.hidden = true; return; }
      if (!els.legalModal.hidden) { e.preventDefault(); els.legalModal.hidden = true; return; }
    }
    if (els.detailModal.hidden && els.legalModal.hidden && document.activeElement !== els.searchInput) {
      const list = filteredApps();
      if (!list.length) return;
      const idx = Math.max(0, list.findIndex((a) => a.id === state.focusedAppId));
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        state.focusedAppId = list[(idx + 1) % list.length].id;
        render();
        els.grid.querySelector('.is-focused')?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        state.focusedAppId = list[(idx - 1 + list.length) % list.length].id;
        render();
        els.grid.querySelector('.is-focused')?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      }
    }
  });

  loadCatalog(false);
  setInterval(() => {
    if (!document.hidden) loadCatalog(false);
  }, 30000);
})();
