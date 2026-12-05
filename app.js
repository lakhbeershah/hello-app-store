(() => {
  'use strict';

  const state = {
    catalog: null,
    sort: 'recommended',
    query: '',
  };

  const els = {
    grid: document.getElementById('appsGrid'),
    empty: document.getElementById('emptyState'),
    statusSummary: document.getElementById('statusSummary'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchDrawer: document.getElementById('searchDrawer'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    sortBtn: document.getElementById('sortBtn'),
    sortMenu: document.getElementById('sortMenu'),
    refreshBtn: document.getElementById('refreshBtn'),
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
      case 'iptv':
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 3 4 3 4-3M10 10l5 2.5-5 2.5v-5Z"/></svg>';
      case 'gamebox':
      case 'gamepad':
      default:
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M6 12h4M8 10v4M15.5 11.5h.01M18 13.5h.01"/></svg>';
    }
  }

  function primaryEdition(app) {
    return app.opensource || app.playstore;
  }

  function filteredApps() {
    const apps = state.catalog?.apps ? [...state.catalog.apps] : [];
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

  function render() {
    const list = filteredApps();
    els.statusSummary.textContent = `Showing ${list.length} verified app${list.length === 1 ? '' : 's'} · Signed & SHA-256 Verified`;

    if (!list.length) {
      els.grid.innerHTML = '';
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    els.grid.innerHTML = list.map((app) => {
      const ed = primaryEdition(app);
      const hasReel = !!(app.promoVideo && app.promoVideo.mp4Url);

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
            ${hasReel ? `<button type="button" class="tag-pill video" data-action="reel" data-id="${esc(app.id)}">▶ Watch Reel (${Math.round(app.promoVideo.durationSec || 25)}s)</button>` : ''}
          </div>

          <div class="card-actions">
            <a class="btn-act-primary" href="${esc(ed?.apkUrl || '#')}" download>
              ⬇ Install APK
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

  function openDetail(appId) {
    const app = (state.catalog?.apps || []).find((x) => x.id === appId);
    if (!app) return;

    const ed = primaryEdition(app);

    els.detailIcon.style.background = `linear-gradient(135deg, ${app.gradStart || '#10B981'}, ${app.gradEnd || '#01875F'})`;
    els.detailIcon.innerHTML = iconSvg(app.iconType);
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
      <div class="card-actions">
        <a class="btn-act-primary" href="${esc(ed?.apkUrl || '#')}" download>⬇ Install APK (${esc(ed?.apkSize || '')})</a>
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
          <p><strong>Hello App Store</strong> distributes signed releases for Android phones and Android TVs directly from GitHub Releases.</p>
          <p>Inside the native Hello App Store app, you get 1-tap Install, Update, Open, Uninstall, and launch update checklists with SHA-256 verification.</p>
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
          <p>All apps are signed with the same Hello Studio certificate and verified by SHA-256 checksums before Android PackageInstaller installs or updates them.</p>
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
        els.spotlightSub.innerHTML = `Get <strong>Hello App Store v${esc(su.versionName)}</strong> (${esc(su.apkSize)}) on your Android Phone or TV — automatic update popups on launch, instant 1-tap Install/Update/Open/Uninstall, and inline launch reels.`;
      }
      render();
    } catch (err) {
      els.statusSummary.textContent = `Failed to load apps.json: ${err.message}`;
    }
  }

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
