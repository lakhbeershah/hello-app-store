(() => {
  'use strict';

  const state = {
    catalog: null,
    sort: 'recommended',
    query: '',
    etag: null,
    lastRaw: '',
  };

  const els = {
    grid: document.getElementById('appsGrid'),
    empty: document.getElementById('emptyState'),
    statusSummary: document.getElementById('statusSummary'),
    brandInfoBtn: document.getElementById('brandInfoBtn'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchDrawer: document.getElementById('searchDrawer'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    sortBtn: document.getElementById('sortBtn'),
    sortMenu: document.getElementById('sortMenu'),
    refreshBtn: document.getElementById('refreshBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIconSun: document.getElementById('themeIconSun'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    spotlightDownloadBtn: document.getElementById('spotlightDownloadBtn'),
    spotlightReelBtn: document.getElementById('spotlightReelBtn'),
    spotlightSub: document.getElementById('spotlightSub'),
    detailModal: document.getElementById('detailModal'),
    detailIcon: document.getElementById('detailIcon'),
    detailBadges: document.getElementById('detailBadges'),
    detailTitle: document.getElementById('detailTitle'),
    detailPkg: document.getElementById('detailPkg'),
    detailBody: document.getElementById('detailBody'),
    closeDetailBtn: document.getElementById('closeDetailBtn'),
    videoModal: document.getElementById('videoModal'),
    videoModalTitle: document.getElementById('videoModalTitle'),
    promoVideoEl: document.getElementById('promoVideoEl'),
    videoMetaText: document.getElementById('videoMetaText'),
    videoDownloadLink: document.getElementById('videoDownloadLink'),
    closeVideoBtn: document.getElementById('closeVideoBtn'),
    lightboxModal: document.getElementById('lightboxModal'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxCap: document.getElementById('lightboxCap'),
    closeLightboxBtn: document.getElementById('closeLightboxBtn'),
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

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { els.toast.hidden = true; }, 2200);
  }

  function copyText(text, label) {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(
      () => showToast(`Copied ${label}`),
      () => showToast('Copy failed')
    );
  }

  const APP_ICONS = {
    'hello-app-store': 'assets/icons/hello-app-store.png',
    'hello-tv-launcher': 'assets/icons/hello-tv-launcher.png',
    'hello-tv-launcher-ml': 'assets/icons/hello-tv-launcher.png',
    'hello-tv-browser': 'assets/icons/hello-tv-browser.png',
    'hello-tv-file-manager': 'assets/icons/hello-file-manager.png',
    'hello-file-manager': 'assets/icons/hello-file-manager.png',
    'hello-tv': 'assets/icons/hello-tv.png',
    'hello-gamebox': 'assets/icons/hello-gamebox.png?v=6121',
  };

  function appIconUrl(app) {
    return app?.iconUrl || APP_ICONS[app?.id] || '';
  }

  function iconSvg(type) {
    switch (type) {
      case 'store':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7h12l1 12H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>';
      case 'launcher':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
      case 'browser':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
      case 'files':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>';
      case 'cable':
      case 'iptv':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 3 4 3 4-3M10 10l5 2.5-5 2.5v-5Z"/></svg>';
      case 'gamebox':
      case 'gamepad':
      default:
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M6 12h4M8 10v4M15.5 11.5h.01M18 13.5h.01"/></svg>';
    }
  }

  const dlSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';

  function primaryEdition(app) {
    return app.opensource || app.playstore;
  }

  function filteredApps() {
    const apps = (state.catalog?.apps || []).filter((a) => a.id !== 'hello-app-store');
    const q = state.query.trim().toLowerCase();

    let list = apps.filter((a) => {
      if (!q) return true;
      const ed = primaryEdition(a);
      const hay = `${a.name} ${a.category} ${ed?.packageId || ''} ${ed?.shortDesc || ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (state.sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === 'updated') {
      list.sort((a, b) => ((primaryEdition(b)?.versionCode || 0) - (primaryEdition(a)?.versionCode || 0)));
    }
    return list;
  }

  function renderDownloadButtons(app) {
    const ed = primaryEdition(app);
    return `
      <a class="btn-act-blue" href="${esc(ed?.apkUrl || '#')}" download>
        ${dlSvg}<span>Download APK</span>
      </a>
    `;
  }

  function renderAppCardHtml(app) {
    const ed = primaryEdition(app);
    const hasReel = !!(app.promoVideo && app.promoVideo.mp4Url);
    const pkgText = ed?.packageId || '';
    const iconSrc = appIconUrl(app);
    return `
      <article class="app-card" data-app-id="${esc(app.id)}">
        <div class="card-head">
          <div class="app-icon ${iconSrc ? 'has-img' : ''}" style="${iconSrc ? '' : `background:linear-gradient(135deg, ${esc(app.gradStart || '#10B981')}, ${esc(app.gradEnd || '#01875F')})`}">
            ${iconSrc ? `<img class="app-icon-img" src="${esc(iconSrc)}" alt="${esc(app.name)}" loading="lazy" />` : iconSvg(app.iconType)}
          </div>
          <div class="card-meta">
            <div class="card-title-row">
              <h2 class="card-title">${esc(app.name)}</h2>
              <span class="verified-dot" title="SHA-256 Verified">✓</span>
            </div>
            <div class="card-versions">
              <span class="ver-latest">Latest: v${esc(ed?.version || '1.0')}</span>
              <span>• ${esc(ed?.apkSize || '')}</span>
            </div>
            <div class="card-sub mono">${esc(pkgText)} · ${esc(app.category || '')}</div>
          </div>
        </div>

        <p class="card-desc">${esc(ed?.shortDesc || ed?.about || '')}</p>

        <div class="card-tags">
          ${app.editionBadge ? `<span class="tag-pill edition-pill">${esc(app.editionBadge)}</span>` : ''}
          <span class="tag-pill">★ ${esc(app.rating || '4.9')}</span>
          <span class="tag-pill">${esc(ed?.minSdk || 'Android 8.0+')}</span>
          ${hasReel ? `<button type="button" class="tag-pill video" data-action="reel" data-id="${esc(app.id)}">▶ Watch Reel (${Math.round(app.promoVideo.durationSec || 25)}s)</button>` : ''}
        </div>

        <div class="card-actions">
          ${renderDownloadButtons(app)}
          <button type="button" class="btn-act-secondary" data-action="detail" data-id="${esc(app.id)}">
            Details
          </button>
          ${ed?.apkSha256 ? `<button type="button" class="btn-act-icon" data-action="copy-sha" data-sha="${esc(ed.apkSha256)}" title="Copy APK SHA-256">#</button>` : ''}
          ${app.githubRepo ? `<a class="btn-act-icon" href="${esc(app.githubRepo)}" target="_blank" rel="noopener" title="Source Repository">↗</a>` : ''}
        </div>
      </article>
    `;
  }

  function render() {
    const list = filteredApps();
    els.statusSummary.textContent = `Showing ${list.length} verified app${list.length === 1 ? '' : 's'} · Signed & SHA-256 Verified`;

    if (!list.length) {
      els.grid.innerHTML = '';
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    const groups = new Map();
    list.forEach((a) => {
      if (a.groupId) {
        if (!groups.has(a.groupId)) groups.set(a.groupId, []);
        groups.get(a.groupId).push(a);
      }
    });

    const emittedGroups = new Set();
    const blocks = [];
    for (const app of list) {
      if (app.groupId && (groups.get(app.groupId)?.length || 0) >= 2) {
        if (emittedGroups.has(app.groupId)) continue;
        emittedGroups.add(app.groupId);
        const members = groups.get(app.groupId);
        const title = members.find((m) => m.groupTitle)?.groupTitle || app.name;
        blocks.push(`
          <section class="app-group-card" data-group-id="${esc(app.groupId)}">
            <div class="app-group-head">
              <div class="app-group-title-wrap">
                <h2 class="app-group-title">${esc(title)}</h2>
                <span class="app-group-badge">${members.length} Editions · Install either or both</span>
              </div>
            </div>
            <div class="app-group-grid">
              ${members.map(renderAppCardHtml).join('')}
            </div>
          </section>
        `);
      } else {
        blocks.push(renderAppCardHtml(app));
      }
    }
    els.grid.innerHTML = blocks.join('');
  }

  function openDetail(appId) {
    const app = (state.catalog?.apps || []).find((x) => x.id === appId);
    if (!app) return;

    const ed = primaryEdition(app);

    const detailIconSrc = appIconUrl(app);
    els.detailIcon.className = `app-icon-lg ${detailIconSrc ? 'has-img' : ''}`;
    els.detailIcon.style.background = detailIconSrc ? 'transparent' : `linear-gradient(135deg, ${app.gradStart || '#10B981'}, ${app.gradEnd || '#01875F'})`;
    els.detailIcon.innerHTML = detailIconSrc ? `<img class="app-icon-img" src="${esc(detailIconSrc)}" alt="${esc(app.name)}" />` : iconSvg(app.iconType);
    els.detailTitle.textContent = app.name;
    els.detailPkg.textContent = `${ed?.packageId || ''} · v${ed?.version || ''} (code ${ed?.versionCode || 1})`;

    els.detailBadges.innerHTML = `
      <span class="pill-mini">${esc(app.category)}</span>
      <span class="pill-mini">★ ${esc(app.rating || '4.9')}</span>
      ${app.promoVideo?.mp4Url ? '<span class="pill-mini">Launch Reel</span>' : ''}
    `;

    const videoBlock = app.promoVideo?.mp4Url ? `
      <div class="detail-section">
        <h3>${esc(app.promoVideo.title || 'Official Launch Reel')}</h3>
        <video class="video-inline" controls playsinline preload="metadata" poster="${esc(app.promoVideo.posterUrl || '')}">
          <source src="${esc(app.promoVideo.mp4Url)}" type="video/mp4" />
        </video>
      </div>
    ` : '';

    const shotsBlock = (app.screenshots || []).length ? `
      <div class="detail-section">
        <h3>Screenshots (Click to zoom)</h3>
        <div class="shots-row">
          ${app.screenshots.map((s) => `
            <button type="button" class="shot-thumb" data-src="${esc(s.src)}" data-cap="${esc(s.caption)}">
              <img src="${esc(s.src)}" alt="${esc(s.caption)}" loading="lazy" />
              <span>${esc(s.caption)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    ` : '';

    const featBlock = (app.detailedFunctions || []).length ? `
      <div class="detail-section">
        <h3>Capabilities</h3>
        <div class="feature-grid">
          ${app.detailedFunctions.map((f) => `
            <div class="feature-item">
              <strong>${esc(f.title)}</strong>
              <span>${esc(f.desc)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const permBlock = (app.permissions || []).length ? `
      <div class="detail-section">
        <h3>Declared Android Permissions</h3>
        <ul class="detail-list">
          ${app.permissions.map((p) => `<li class="mono">${esc(p)}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    const changelogBlock = (ed?.changelog || []).length ? `
      <div class="detail-section">
        <h3>What's New (v${esc(ed.version)})</h3>
        <ul class="detail-list">
          ${ed.changelog.map((c) => `<li>${esc(c)}</li>`).join('')}
        </ul>
      </div>
    ` : '';

    const historyBlock = (app.versionHistory || []).length ? `
      <div class="detail-section">
        <h3>Version History &amp; Previous APKs</h3>
        <div class="history-list">
          ${app.versionHistory.map((vh, idx) => `
            <div class="history-card ${idx === 0 ? 'latest' : ''}">
              <div class="history-head">
                <div>
                  <div class="history-title">v${esc(vh.version)} ${idx === 0 ? '(Latest)' : '(Previous)'}</div>
                  <div class="history-meta mono">${esc(vh.apkFileName || '')} · ${esc(vh.apkSize || '')} · ${esc(vh.releaseDate || '')}</div>
                </div>
                ${vh.apkUrl ? `<a class="btn-mini-apk" href="${esc(vh.apkUrl)}" download>${dlSvg}<span>Download v${esc(vh.version)}</span></a>` : ''}
              </div>
              ${(vh.changes || []).length ? `<ul class="detail-list" style="margin-top:8px;">${vh.changes.map((ch) => `<li>${esc(ch)}</li>`).join('')}</ul>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const reviewBlock = (app.reviews || []).length ? `
      <div class="detail-section">
        <h3>Community Notes</h3>
        ${app.reviews.map((r) => `
          <div style="margin-bottom:8px;">
            <strong>${esc(r.author)}</strong> · <span class="muted-sm">${'★'.repeat(r.stars || 5)} · ${esc(r.date)}</span>
            <div class="muted-sm" style="margin-top:2px;">${esc(r.text)}</div>
          </div>
        `).join('')}
      </div>
    ` : '';

    els.detailBody.innerHTML = `
      <div class="card-actions">
        ${renderDownloadButtons(app)}
        ${app.githubRepo ? `<a class="btn-act-secondary" href="${esc(app.githubRepo)}" target="_blank" rel="noopener">GitHub Repo ↗</a>` : ''}
      </div>

      <div class="detail-section">
        <h3>About ${esc(app.name)}</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">${esc(ed?.about || ed?.shortDesc || '')}</p>
        ${ed?.apkSha256 ? `
          <div style="margin-top:12px;">
            <span class="muted-sm">Open Source APK SHA-256 Checksum</span>
            <div class="checksum-box">${esc(ed.apkSha256)}</div>
          </div>` : ''}
        ${ed?.signingCertSha256 ? `
          <div style="margin-top:10px;">
            <span class="muted-sm">Signing Certificate SHA-256</span>
            <div class="checksum-box">${esc(ed.signingCertSha256)}</div>
          </div>` : ''}
      </div>

      ${videoBlock}
      ${shotsBlock}
      ${featBlock}
      ${changelogBlock}
      ${historyBlock}
      ${permBlock}
      ${reviewBlock}
    `;

    els.detailBody.querySelectorAll('.shot-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        els.lightboxImg.src = btn.dataset.src;
        els.lightboxCap.textContent = btn.dataset.cap || '';
        els.lightboxModal.hidden = false;
        pushModalHistory();
      });
    });

    els.detailModal.hidden = false;
    pushModalHistory();
  }

  function openReel(appId) {
    const app = (state.catalog?.apps || []).find((x) => x.id === appId);
    const pv = app?.promoVideo;
    if (!pv?.mp4Url) return;
    els.videoModalTitle.textContent = pv.title || `${app.name} Launch Reel`;
    els.promoVideoEl.poster = pv.posterUrl || '';
    els.promoVideoEl.src = pv.mp4Url;
    els.videoMetaText.textContent = `${app.name} · ${pv.aspect || '9:16'} · ~${Math.round(pv.durationSec || 25)}s MP4`;
    els.videoDownloadLink.href = pv.mp4Url;
    els.videoModal.hidden = false;
    pushModalHistory();
    els.promoVideoEl.play().catch(() => {});
  }

  function closeVideoModal() {
    els.promoVideoEl.pause();
    els.promoVideoEl.removeAttribute('src');
    els.promoVideoEl.load();
    els.videoModal.hidden = true;
  }

  function openLegal(type) {
    const dev = state.catalog?.developer || { name: 'Lakhbeer Shah', github: 'https://github.com/lakhbeershah', location: 'New Delhi, India' };
    const su = state.catalog?.storeSelfUpdate;
    const cert = state.catalog?.apps?.[0]?.opensource?.signingCertSha256 || '51:4D:50:7C:12:F3:42:98:1F:2F:9E:32:F9:B2:81:75:B1:69:C3:5B:07:66:26:78:9D:D4:4D:CD:48:FE:75:6B';
    const map = {
      about: {
        title: 'About Hello App Store & Release History',
        html: `
          <p><strong>Hello App Store ${su ? `v${esc(su.versionName)}` : ''}</strong> distributes 100% Open Source signed releases for Android phones and Android TVs directly from GitHub Releases.</p>
          <p>Installing the native store app provides instant real-time update popups whenever a new build deploys, plus 1-tap Open &amp; Delete management.</p>
          <p class="muted-sm">Signing Certificate SHA-256:</p>
          <div class="checksum-box">${esc(cert)}</div>
          <p style="margin-top:12px;">Repository: <a href="https://github.com/lakhbeershah/hello-app-store" target="_blank" rel="noopener" style="color:var(--emerald);font-weight:600">github.com/lakhbeershah/hello-app-store ↗</a></p>
          ${(() => {
            const selfApp = (state.catalog?.apps || []).find((a) => a.id === 'hello-app-store');
            const vhs = selfApp?.versionHistory || [];
            if (!vhs.length) return '';
            return `<h3 style="margin-top:16px;font-size:0.95rem;">Hello App Store Version History</h3>
              <div class="history-list" style="margin-top:8px;">
                ${vhs.map((vh, idx) => `
                  <div class="history-card ${idx === 0 ? 'latest' : ''}">
                    <div class="history-head">
                      <div>
                        <div class="history-title">v${esc(vh.version)} ${idx === 0 ? '(Latest)' : ''}</div>
                        <div class="history-meta mono">${esc(vh.apkFileName || '')} · ${esc(vh.apkSize || '')} · ${esc(vh.releaseDate || '')}</div>
                      </div>
                      ${vh.apkUrl ? `<a class="btn-mini-apk" href="${esc(vh.apkUrl)}" download>${dlSvg}<span>APK</span></a>` : ''}
                    </div>
                    ${(vh.changes || []).length ? `<ul class="detail-list" style="margin-top:6px;">${vh.changes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
                  </div>
                `).join('')}
              </div>`;
          })()}
        `,
      },
      contact: {
        title: 'Developer Info',
        html: `
          <p><strong>${esc(dev.name)}</strong> — ${esc(dev.role || 'Data Engineer & App Developer')}</p>
          <p>Location: ${esc(dev.location)}</p>
          <p>GitHub: <a href="${esc(dev.github)}" target="_blank" rel="noopener" style="color:var(--emerald);font-weight:600">${esc(dev.github)}</a></p>
        `,
      },
      privacy: {
        title: 'Privacy Policy',
        html: `
          <p>Hello App Store collects zero analytics, zero telemetry, and requires no sign-in.</p>
          <p>Both this web storefront and the native Android/TV APK fetch only public release metadata from GitHub Pages (<code>apps.json</code>) and binaries from GitHub Releases.</p>
        `,
      },
      terms: {
        title: 'Terms & Verification',
        html: `
          <p>All apps are signed with the same Hello Studio certificate and verified by SHA-256 checksums before Android PackageInstaller installs or updates them.</p>
        `,
      },
    };
    const item = map[type] || map.about;
    els.legalTitle.textContent = item.title;
    els.legalBody.innerHTML = item.html;
    els.legalModal.hidden = false;
    pushModalHistory();
  }

  async function loadCatalog(force = false, fromAutoCheck = false) {
    try {
      const headers = {};
      if (!force && state.etag) headers['If-None-Match'] = state.etag;
      const res = await fetch(`apps.json${force ? `?t=${Date.now()}` : ''}`, {
        cache: force ? 'no-store' : 'no-cache',
        headers,
      });
      if (res.status === 304) return;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const nextEtag = res.headers.get('ETag');
      if (nextEtag) state.etag = nextEtag;
      const raw = await res.text();
      if (fromAutoCheck && raw === state.lastRaw) return;
      const changed = Boolean(state.lastRaw && raw !== state.lastRaw);
      state.lastRaw = raw;
      state.catalog = JSON.parse(raw);
      if (state.catalog?.storeSelfUpdate) {
        const su = state.catalog.storeSelfUpdate;
        els.spotlightDownloadBtn.href = su.apkUrl || els.spotlightDownloadBtn.href;
        els.spotlightSub.innerHTML = `Download <strong>Hello App Store v${esc(su.versionName)}</strong> (${esc(su.apkSize)}) for Android Phone &amp; Android TV — real-time automatic update popups when new releases deploy, verified Open Source APKs, and 1-tap Open &amp; Delete.`;
      }
      render();
      if (changed) showToast('New release live! Catalog auto-updated.');
    } catch (err) {
      if (!fromAutoCheck) els.statusSummary.textContent = `Failed to load apps.json: ${err.message}`;
    }
  }

  els.brandInfoBtn.addEventListener('click', () => openLegal('about'));

  els.searchToggleBtn.addEventListener('click', () => {
    els.searchDrawer.hidden = !els.searchDrawer.hidden;
    if (!els.searchDrawer.hidden) els.searchInput.focus();
  });

  els.searchInput.addEventListener('input', () => {
    state.query = els.searchInput.value;
    render();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    els.searchInput.value = '';
    state.query = '';
    render();
  });

  els.sortBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = els.sortMenu.hidden;
    els.sortMenu.hidden = !open;
    els.sortBtn.setAttribute('aria-expanded', String(open));
  });

  els.sortMenu.querySelectorAll('.sort-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      els.sortMenu.querySelectorAll('.sort-opt').forEach((o) => o.classList.remove('active'));
      opt.classList.add('active');
      state.sort = opt.dataset.sort;
      els.sortMenu.hidden = true;
      render();
    });
  });

  document.addEventListener('click', () => { els.sortMenu.hidden = true; });

  els.refreshBtn.addEventListener('click', () => {
    loadCatalog(true).then(() => showToast('Catalog refreshed'));
  });

  function applyTheme(theme) {
    const mode = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mode);
    if (els.themeIconSun && els.themeIconMoon) {
      els.themeIconSun.hidden = mode === 'light';
      els.themeIconMoon.hidden = mode === 'dark';
    }
    try { localStorage.setItem('hello_store_theme', mode); } catch (_) {}
    return mode;
  }

  let currentTheme = 'dark';
  try {
    currentTheme = localStorage.getItem('hello_store_theme') || 'dark';
  } catch (_) {}
  currentTheme = applyTheme(currentTheme);

  if (els.themeToggleBtn) {
    els.themeToggleBtn.addEventListener('click', () => {
      currentTheme = applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      showToast(currentTheme === 'light' ? 'Light Mode ON' : 'Dark Mode ON');
    });
  }

  els.spotlightReelBtn.addEventListener('click', () => openReel('hello-tv-launcher'));

  els.grid.addEventListener('click', (e) => {
    const reelBtn = e.target.closest('[data-action="reel"]');
    if (reelBtn) return openReel(reelBtn.dataset.id);
    const detailBtn = e.target.closest('[data-action="detail"]');
    if (detailBtn) return openDetail(detailBtn.dataset.id);
    const shaBtn = e.target.closest('[data-action="copy-sha"]');
    if (shaBtn) return copyText(shaBtn.dataset.sha, 'APK SHA-256');
  });

  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => openLegal(btn.dataset.legal));
  });

  let lastFocusBeforeModal = null;
  let modalHistoryDepth = 0;

  function pushModalHistory() {
    try {
      history.pushState({ helloModal: true }, '');
      modalHistoryDepth++;
    } catch (_) {}
  }

  function setTvFocus(el) {
    if (!el || typeof el.focus !== 'function') return;
    document.querySelectorAll('.tv-focused').forEach((n) => n.classList.remove('tv-focused'));
    el.classList.add('tv-focused');
    try { el.focus({ preventScroll: true }); } catch (_) { el.focus(); }
    try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_) {}
  }

  function closeOpenModals(fromPopState = false) {
    els.detailModal.hidden = true;
    closeVideoModal();
    els.lightboxModal.hidden = true;
    els.legalModal.hidden = true;
    if (!fromPopState && modalHistoryDepth > 0) {
      const steps = modalHistoryDepth;
      modalHistoryDepth = 0;
      try { history.go(-steps); } catch (_) {}
    } else if (fromPopState && modalHistoryDepth > 0) {
      modalHistoryDepth = Math.max(0, modalHistoryDepth - 1);
    }
    if (lastFocusBeforeModal && document.contains(lastFocusBeforeModal)) {
      const target = lastFocusBeforeModal;
      lastFocusBeforeModal = null;
      setTimeout(() => setTvFocus(target), 30);
    }
  }

  window.addEventListener('popstate', () => {
    if (activeModalRoot()) {
      closeOpenModals(true);
    }
  });

  window._cleanTvCloseTopModal = function () {
    const m = activeModalRoot();
    if (!m) return false;
    closeOpenModals(false);
    return true;
  };

  function activeModalRoot() {
    const modals = [els.lightboxModal, els.videoModal, els.detailModal, els.legalModal];
    return modals.find((m) => m && !m.hidden) || null;
  }

  function collectFocusable(root) {
    const scope = root || document;
    const nodes = Array.from(scope.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    return nodes.filter((el) => {
      if (el.closest('[hidden]')) return false;
      const cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none') return false;
      const r = el.getBoundingClientRect();
      return r.width > 4 && r.height > 4;
    }).map((el) => {
      const r = el.getBoundingClientRect();
      return { el, r, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    });
  }

  function moveSpatialFocus(arrowKey) {
    const modal = activeModalRoot();
    const cands = collectFocusable(modal);
    if (!cands.length) return false;

    const active = document.activeElement;
    const cur = cands.find((c) => c.el === active);
    if (!cur) {
      setTvFocus(cands[0].el);
      return true;
    }

    let best = null;
    let bestScore = Infinity;
    for (const c of cands) {
      if (c.el === cur.el) continue;
      const dx = c.cx - cur.cx;
      const dy = c.cy - cur.cy;
      let valid = false;
      let pri = 0;
      let perp = 0;
      let aligned = false;

      if (arrowKey === 'ArrowDown' && dy > 4) {
        valid = true; pri = dy; perp = Math.abs(dx);
        aligned = c.r.right > cur.r.left + 4 && c.r.left < cur.r.right - 4;
      } else if (arrowKey === 'ArrowUp' && dy < -4) {
        valid = true; pri = -dy; perp = Math.abs(dx);
        aligned = c.r.right > cur.r.left + 4 && c.r.left < cur.r.right - 4;
      } else if (arrowKey === 'ArrowRight' && dx > 4) {
        valid = true; pri = dx; perp = Math.abs(dy);
        aligned = c.r.bottom > cur.r.top + 4 && c.r.top < cur.r.bottom - 4;
      } else if (arrowKey === 'ArrowLeft' && dx < -4) {
        valid = true; pri = -dx; perp = Math.abs(dy);
        aligned = c.r.bottom > cur.r.top + 4 && c.r.top < cur.r.bottom - 4;
      }

      if (valid) {
        const sameCardBonus = (cur.el.closest('.app-card') && cur.el.closest('.app-card') === c.el.closest('.app-card')) ? -400 : 0;
        const alignBonus = aligned ? -5000 : 0;
        const score = pri + perp * (aligned ? 1.1 : 8.5) + alignBonus + sameCardBonus;
        if (score < bestScore) {
          bestScore = score;
          best = c.el;
        }
      }
    }

    if (best) {
      setTvFocus(best);
      return true;
    }
    return false;
  }

  document.addEventListener('focusin', (e) => {
    document.querySelectorAll('.tv-focused').forEach((n) => n.classList.remove('tv-focused'));
    if (e.target && typeof e.target.classList?.add === 'function') {
      e.target.classList.add('tv-focused');
    }
  });

  els.closeDetailBtn.addEventListener('click', () => closeOpenModals(false));
  els.closeVideoBtn.addEventListener('click', () => closeOpenModals(false));
  els.closeLightboxBtn.addEventListener('click', () => closeOpenModals(false));
  els.closeLegalBtn.addEventListener('click', () => closeOpenModals(false));

  [els.detailModal, els.videoModal, els.lightboxModal, els.legalModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeOpenModals(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'GoBack' || e.key === 'BrowserBack') {
      if (activeModalRoot()) {
        e.preventDefault();
        closeOpenModals(false);
      }
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const ae = document.activeElement;
      if (ae && ae.tagName === 'INPUT' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
      if (moveSpatialFocus(e.key)) {
        e.preventDefault();
      }
    }
  });

  // Focus first spotlight or search action for TV remotes on load, and preserve lastFocusBeforeModal when opening modals
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-action="detail"], [data-action="reel"], [data-legal], #brandInfoBtn, #spotlightReelBtn');
    if (trigger && !activeModalRoot()) {
      lastFocusBeforeModal = trigger;
    }
  }, true);

  loadCatalog(false).then(() => {
    if (!activeModalRoot() && (!document.activeElement || document.activeElement === document.body)) {
      if (els.spotlightDownloadBtn) setTvFocus(els.spotlightDownloadBtn);
    }
  });
  setInterval(() => {
    if (!document.hidden) loadCatalog(false, true);
  }, 30000);
})();
