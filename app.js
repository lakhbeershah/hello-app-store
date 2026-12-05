(() => {
  'use strict';

  const state = {
    catalog: null,
    filter: 'all',
    track: 'opensource',
    sort: 'recommended',
    query: '',
  };

  const els = {
    grid: document.getElementById('appsGrid'),
    empty: document.getElementById('emptyState'),
    statusSummary: document.getElementById('statusSummary'),
    countAll: document.getElementById('countAll'),
    countOS: document.getElementById('countOS'),
    countPS: document.getElementById('countPS'),
    countVid: document.getElementById('countVid'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchDrawer: document.getElementById('searchDrawer'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    sortBtn: document.getElementById('sortBtn'),
    sortMenu: document.getElementById('sortMenu'),
    refreshBtn: document.getElementById('refreshBtn'),
    trackSelect: document.getElementById('trackSelect'),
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
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 3 4 3 4-3M10 10l5 2.5-5 2.5v-5Z"/></svg>';
      case 'gamebox':
      default:
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M6 12h4M8 10v4M15.5 11.5h.01M18 13.5h.01"/></svg>';
    }
  }

  function pickEdition(app) {
    if (state.filter === 'playstore') return { key: 'playstore', ed: app.playstore || app.opensource };
    if (state.filter === 'opensource') return { key: 'opensource', ed: app.opensource || app.playstore };
    if (state.track === 'playstore' && app.playstore) return { key: 'playstore', ed: app.playstore };
    return { key: app.opensource ? 'opensource' : 'playstore', ed: app.opensource || app.playstore };
  }

  function filteredApps() {
    const apps = state.catalog?.apps ? [...state.catalog.apps] : [];
    const q = state.query.trim().toLowerCase();

    let list = apps.filter((a) => {
      if (state.filter === 'opensource' && !a.opensource) return false;
      if (state.filter === 'playstore' && !a.playstore) return false;
      if (state.filter === 'video' && !(a.promoVideo && a.promoVideo.mp4Url)) return false;
      if (!q) return true;
      const hay = `${a.name} ${a.category} ${a.opensource?.packageId || ''} ${a.playstore?.packageId || ''} ${a.opensource?.shortDesc || ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (state.sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === 'updated') {
      list.sort((a, b) => (b.opensource?.versionCode || 0) - (a.opensource?.versionCode || 0));
    }
    return list;
  }

  function render() {
    const apps = state.catalog?.apps || [];
    els.countAll.textContent = apps.length;
    els.countOS.textContent = apps.filter((a) => !!a.opensource).length;
    els.countPS.textContent = apps.filter((a) => !!a.playstore).length;
    els.countVid.textContent = apps.filter((a) => !!(a.promoVideo && a.promoVideo.mp4Url)).length;

    const list = filteredApps();
    els.statusSummary.textContent = `Showing ${list.length} verified release${list.length === 1 ? '' : 's'} · Track: ${state.track === 'playstore' ? 'Play Store Clean' : 'Open-Source / Direct'} · Schema v${state.catalog?.schemaVersion || 2}`;

    if (!list.length) {
      els.grid.innerHTML = '';
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    els.grid.innerHTML = list.map((app) => {
      const { key, ed } = pickEdition(app);
      const trackLabel = key === 'playstore' ? 'Play Store Clean' : 'Open-Source';
      const hasReel = !!(app.promoVideo && app.promoVideo.mp4Url);
      const aabBadge = ed?.aabUrl ? `<span class="tag-pill">AAB ${esc(ed.aabSize || '')}</span>` : '';

      return `
        <article class="app-card" data-app-id="${esc(app.id)}">
          <div class="card-head">
            <div class="app-icon" style="background:linear-gradient(135deg, ${esc(app.gradStart || '#10B981')}, ${esc(app.gradEnd || '#01875F')})">
              ${iconSvg(app.iconType)}
            </div>
            <div class="card-meta">
              <div class="card-title-row">
                <h2 class="card-title">${esc(app.name)}</h2>
                <span class="verified-dot" title="SHA-256 Verified">✓</span>
              </div>
              <div class="card-versions">
                <span>Track: <strong>${esc(trackLabel)}</strong></span>
                <span class="ver-latest">Latest: v${esc(ed?.version || '1.0')}</span>
                <span>• ${esc(ed?.apkSize || '')}</span>
              </div>
              <div class="card-sub mono">${esc(ed?.packageId || '')} · ${esc(app.category || '')}</div>
            </div>
          </div>

          <p class="card-desc">${esc(ed?.shortDesc || ed?.about || '')}</p>

          <div class="card-tags">
            <span class="tag-pill">★ ${esc(app.rating || '4.9')}</span>
            <span class="tag-pill">${esc(ed?.minSdk || 'Android 8.0+')}</span>
            ${aabBadge}
            ${hasReel ? `<button type="button" class="tag-pill video" data-action="reel" data-id="${esc(app.id)}">▶ Watch Reel (${Math.round(app.promoVideo.durationSec || 25)}s)</button>` : ''}
          </div>

          <div class="card-actions">
            <a class="${key === 'playstore' ? 'btn-act-amber' : 'btn-act-primary'}" href="${esc(ed?.apkUrl || '#')}" download>
              ⬇ Download APK
            </a>
            <button type="button" class="btn-act-secondary" data-action="detail" data-id="${esc(app.id)}">
              Details
            </button>
            ${ed?.apkSha256 ? `<button type="button" class="btn-act-icon" data-action="copy-sha" data-sha="${esc(ed.apkSha256)}" title="Copy APK SHA-256">#</button>` : ''}
            ${app.githubRepo ? `<a class="btn-act-icon" href="${esc(app.githubRepo)}" target="_blank" rel="noopener" title="Source Repository">↗</a>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  function openDetail(appId, forcedEdition) {
    const app = (state.catalog?.apps || []).find((x) => x.id === appId);
    if (!app) return;

    const picked = forcedEdition
      ? { key: forcedEdition, ed: app[forcedEdition] || app.opensource || app.playstore }
      : pickEdition(app);
    const { key, ed } = picked;

    els.detailIcon.style.background = `linear-gradient(135deg, ${app.gradStart || '#10B981'}, ${app.gradEnd || '#01875F'})`;
    els.detailIcon.innerHTML = iconSvg(app.iconType);
    els.detailTitle.textContent = app.name;
    els.detailPkg.textContent = `${ed?.packageId || ''} · v${ed?.version || ''} (code ${ed?.versionCode || 1})`;

    els.detailBadges.innerHTML = `
      <span class="pill-mini">${esc(app.category)}</span>
      <span class="pill-mini">★ ${esc(app.rating || '4.9')}</span>
      ${app.promoVideo?.mp4Url ? '<span class="pill-mini">Launch Reel</span>' : ''}
    `;

    const edSwitcher = (app.opensource && app.playstore) ? `
      <div class="edition-switch">
        <button type="button" class="ed-tab ${key === 'opensource' ? 'active' : ''}" data-ed="opensource">Open-Source (${esc(app.opensource.apkSize)})</button>
        <button type="button" class="ed-tab ${key === 'playstore' ? 'active' : ''}" data-ed="playstore">Play Store Clean (${esc(app.playstore.apkSize)})</button>
      </div>
    ` : '';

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
        <h3>Architecture &amp; Capabilities</h3>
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
        <h3>Changelog (v${esc(ed.version)})</h3>
        <ul class="detail-list">
          ${ed.changelog.map((c) => `<li>${esc(c)}</li>`).join('')}
        </ul>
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
      ${edSwitcher}
      <div class="card-actions">
        <a class="btn-act-primary" href="${esc(ed?.apkUrl || '#')}" download>⬇ Download APK (${esc(ed?.apkSize || '')})</a>
        ${ed?.aabUrl ? `<a class="btn-act-amber" href="${esc(ed.aabUrl)}" download>⬇ Download AAB (${esc(ed.aabSize || '')})</a>` : ''}
        ${app.githubRepo ? `<a class="btn-act-secondary" href="${esc(app.githubRepo)}" target="_blank" rel="noopener">GitHub Repo ↗</a>` : ''}
      </div>

      <div class="detail-section">
        <h3>About ${esc(app.name)}</h3>
        <p style="margin:0;color:#CBD5E1;font-size:0.9rem;">${esc(ed?.about || ed?.shortDesc || '')}</p>
        ${ed?.apkSha256 ? `
          <div style="margin-top:12px;">
            <span class="muted-sm">APK SHA-256 Checksum</span>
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
      ${permBlock}
      ${reviewBlock}
    `;

    els.detailBody.querySelectorAll('.ed-tab').forEach((btn) => {
      btn.addEventListener('click', () => openDetail(appId, btn.dataset.ed));
    });
    els.detailBody.querySelectorAll('.shot-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        els.lightboxImg.src = btn.dataset.src;
        els.lightboxCap.textContent = btn.dataset.cap || '';
        els.lightboxModal.hidden = false;
      });
    });

    els.detailModal.hidden = false;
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
    els.promoVideoEl.play().catch(() => {});
  }

  function closeVideoModal() {
    els.promoVideoEl.pause();
    els.promoVideoEl.removeAttribute('src');
    els.promoVideoEl.load();
    els.videoModal.hidden = true;
  }

  function openLegal(type) {
    const dev = state.catalog?.developer || { name: 'Lanbir Shah', github: 'https://github.com/lakhbeershah', location: 'New Delhi, India' };
    const map = {
      about: {
        title: 'About Hello App Store',
        html: `
          <p><strong>Hello App Store</strong> distributes signed Open-Source and Play Store Clean builds for Android phones and Android TVs directly from GitHub Releases.</p>
          <p>Every binary listed in <code>apps.json</code> is signed with the central Hello Studio certificate (<code>51:4D:50...FE:75:6B</code>) and validated with SHA-256 checksums before installation in the native Android client.</p>
        `,
      },
      contact: {
        title: 'Developer Info',
        html: `
          <p><strong>${esc(dev.name)}</strong> — ${esc(dev.role || 'Data Engineer & App Developer')}</p>
          <p>Location: ${esc(dev.location)}</p>
          <p>GitHub: <a href="${esc(dev.github)}" target="_blank" rel="noopener" style="color:#34D399">${esc(dev.github)}</a></p>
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
          <p>Open-Source tracks are provided free of ads and trackers. Play Store Clean tracks include Google Play-compliant AAB bundles without non-Play self-update code.</p>
          <p>Always verify APK SHA-256 digests when sideloading manually; the native Hello App Store app checks every SHA-256 automatically before invoking Android PackageInstaller.</p>
        `,
      },
    };
    const item = map[type] || map.about;
    els.legalTitle.textContent = item.title;
    els.legalBody.innerHTML = item.html;
    els.legalModal.hidden = false;
  }

  async function loadCatalog(force = false) {
    try {
      const res = await fetch(`apps.json${force ? `?t=${Date.now()}` : ''}`, { cache: force ? 'no-store' : 'default' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.catalog = await res.json();
      if (state.catalog?.storeSelfUpdate) {
        const su = state.catalog.storeSelfUpdate;
        els.spotlightDownloadBtn.href = su.apkUrl || els.spotlightDownloadBtn.href;
        els.spotlightSub.innerHTML = `Get <strong>Hello App Store v${esc(su.versionName)}</strong> (${esc(su.apkSize)}) for Android Phone &amp; Android TV — automatic GitHub version tracking, SHA-256 verification, 1-tap uninstall, and inline launch reels.`;
      }
      render();
    } catch (err) {
      els.statusSummary.textContent = `Failed to load apps.json: ${err.message}`;
    }
  }

  // Wire events
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.dataset.filter;
      render();
    });
  });

  els.trackSelect.addEventListener('change', () => {
    state.track = els.trackSelect.value;
    render();
  });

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

  els.closeDetailBtn.addEventListener('click', () => { els.detailModal.hidden = true; });
  els.closeVideoBtn.addEventListener('click', closeVideoModal);
  els.closeLightboxBtn.addEventListener('click', () => { els.lightboxModal.hidden = true; });
  els.closeLegalBtn.addEventListener('click', () => { els.legalModal.hidden = true; });

  [els.detailModal, els.videoModal, els.lightboxModal, els.legalModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) {
        if (m === els.videoModal) closeVideoModal();
        else m.hidden = true;
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      els.detailModal.hidden = true;
      closeVideoModal();
      els.lightboxModal.hidden = true;
      els.legalModal.hidden = true;
    }
  });

  loadCatalog(false);
})();
