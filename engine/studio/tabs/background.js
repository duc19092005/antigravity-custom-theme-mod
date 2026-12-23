// Background & Presets tab for Custom Theme Studio.
window.__AGY_STUDIO_TABS__ = window.__AGY_STUDIO_TABS__ || {};
window.__AGY_STUDIO_TABS__.bg = function renderBackgroundTab(s) {
  const { body, t, tip, row, card, syncBadge, syncDialogGlass, deleteMedia, render, revealWhenReady, prepareRevealVeil, ctx, W } = s;
  const { THEMES, THEME_KEYS, CHECK_SVG, escapeHtml, isSameMediaUrl, deriveMediaName, getMediaLibrary, upsertSavedMedia, getState, resolveMediaUrl, sanitizeCssUrl, applyTheme } = ctx;
  const st = getState();
  let browseMode = st.wpMode === 'video' ? 'video' : 'image';
  const isVid = browseMode === 'video';
  const prevThumb = resolveMediaUrl(st.customWp || THEMES[st.themeName]?.wallpaper || '');
  const prevBg = prevThumb
    ? `background:url('${sanitizeCssUrl(prevThumb)}') ${THEMES[st.themeName]?.bgPosition || 'center'}/cover`
    : 'background:#161b2e';

  body.innerHTML = `<div class="agy-scroll">
    ${card('', '', `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <div id="agy-mode-seg" class="agy-seg">
          <button id="agy-m-img" type="button" data-mode="image" class="${!isVid ? 'on' : ''}">${escapeHtml(t('modeImage'))}</button>
          <button id="agy-m-vid" type="button" data-mode="video" class="${isVid ? 'on' : ''}">${escapeHtml(t('modeVideo'))}</button>
        </div>
        <div style="display:inline-flex;align-items:center;gap:6px">
          <label class="agy-btn pri">${escapeHtml(t('btnUpload'))}<input id="agy-wp-up" type="file" accept="image/*,video/mp4,video/webm,video/quicktime,video/*" style="display:none"></label>
          ${tip('tipUpload', 'l')}
        </div>
      </div>
      <div id="agy-bg-grid" class="agy-grid"></div>`, '<span id="agy-bg-msg" class="agy-msg"></span>')}
    ${card(escapeHtml(t('secDisplay')), t('subDisplay'),
      row('lblBackdrop', 'tipBackdrop', `<input id="agy-wp-on" class="agy-chk" type="checkbox"${st.wpEnabled ? ' checked' : ''}>`) +
      row('lblAutoTint', 'tipAutoTint', `<span id="agy-auto-swatches" class="agy-swatches"></span><input id="agy-autotint-on" class="agy-chk" type="checkbox"${st.autoTint ? ' checked' : ''}>`) +
      row('lblDim', 'tipDim', `<input id="agy-dim" class="agy-rng" type="range" min="15" max="92" value="${st.dimming}"><span id="agy-dim-v" class="agy-val">${st.dimming}%</span>`) +
      row('lblLiquidGlass', 'tipLiquidGlass', `<input id="agy-lg-on" class="agy-chk" type="checkbox"${st.liquidGlass ? ' checked' : ''}>`) +
      row('lblBlur', 'tipBlur', `<input id="agy-blur" class="agy-rng" type="range" min="0" max="24" value="${st.glassBlur}"><span id="agy-blur-v" class="agy-val">${st.glassBlur}px</span>`) +
      `<div class="agy-lg-prev" style="${prevBg}"><div id="agy-lg-prev-pill" class="agy-lg-prev-pill"><span style="font-weight:600;color:#f4f4f5">${escapeHtml(t('lblLgPreview'))}</span><span id="agy-lg-prev-meta" style="font-size:11.5px;color:#cbd5e1"></span></div></div>`)}
  </div>`;

  const msg = body.querySelector('#agy-bg-msg');
  function syncLgPreview(on, blurPx) {
    const pill = body.querySelector('#agy-lg-prev-pill');
    const meta = body.querySelector('#agy-lg-prev-meta');
    if (!pill || !meta) return;
    const b = Math.max(0, Math.min(24, blurPx));
    meta.textContent = `${on ? t('lgOn') : t('lgOff')} • ${b}px`;
    if (on) {
      const bf = b > 0 ? `saturate(180%) blur(${b}px)` : 'none';
      pill.style.background = 'rgba(255, 255, 255, 0.16)';
      pill.style.border = '1px solid rgba(255, 255, 255, 0.38)';
      pill.style.boxShadow = 'inset 0 1px 1px rgba(255, 255, 255, 0.68), inset 0 -2px 4px rgba(0, 0, 0, 0.25), 0 8px 24px rgba(0, 0, 0, 0.34)';
      pill.style.backdropFilter = bf;
      pill.style.webkitBackdropFilter = bf;
    } else {
      pill.style.background = '#151925';
      pill.style.border = '1px solid rgba(255, 255, 255, 0.10)';
      pill.style.boxShadow = 'none';
      pill.style.backdropFilter = 'none';
      pill.style.webkitBackdropFilter = 'none';
    }
  }

  function renderBgGrid() {
    const cur = getState();
    const vid = browseMode === 'video';
    const bList = THEME_KEYS.filter((n) => Boolean(THEMES[n]?.wallpaperVideo || THEMES[n]?.mediaType === 'video') === vid);
    const sList = getMediaLibrary(vid ? 'video' : 'image');
    const libCard = body.querySelectorAll('.agy-card')[0];
    if (!libCard) return;
    libCard.querySelector('.agy-title').textContent = `${t('secLibrary')} — ${t(vid ? 'modeVideo' : 'modeImage')} (${bList.length + sList.length})`;
    libCard.querySelector('.agy-sub').textContent = t(vid ? 'subLibVid' : 'subLibImg');
    const grid = libCard.querySelector('#agy-bg-grid');
    grid.innerHTML =
      bList.map((name) => {
        const th = THEMES[name];
        const sel = cur.wpMode === browseMode && name === cur.themeName && !(vid ? cur.customVideo : cur.customWp);
        const thumb = resolveMediaUrl(th.wallpaper);
        const bg = thumb ? `background-image:url('${sanitizeCssUrl(thumb)}');background-size:cover;background-position:${th.bgPosition || 'center'}` : `background:${th.bg || '#151925'}`;
        return `<div class="agy-item agy-preset${sel ? ' on' : ''}" data-name="${escapeHtml(name)}"><div style="height:74px;${bg};position:relative;display:flex;align-items:flex-end;padding:8px 12px"><div style="position:absolute;inset:0;background:rgba(6,8,14,.36)"></div><span style="position:relative;z-index:2;font-size:13px;font-weight:600;color:#fff">${escapeHtml(name)}</span></div><div style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="font-size:11.5px;color:#9ca3af;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(th.concept || '')}</span><div>${sel ? CHECK_SVG : ''}</div></div></div>`;
      }).join('') +
      sList.map((it) => {
        const url = resolveMediaUrl(it.url);
        const sel = cur.wpMode === browseMode && isSameMediaUrl(vid ? cur.customVideo : cur.customWp, it.url);
        const name = it.name || deriveMediaName(it.url, t(vid ? 'savedVid' : 'savedImg'));
        const pv = vid
          ? `<video class="agy-vthumb" src="${escapeHtml(url)}#t=0.5" muted loop playsinline preload="metadata" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none"></video>`
          : `<div style="position:absolute;inset:0;background:url('${sanitizeCssUrl(url)}') center/cover;pointer-events:none"></div>`;
        const bs = vid ? 'border:1px solid rgba(56,189,248,.35);color:#bae6fd' : 'border:1px solid rgba(251,191,36,.35);color:#fde68a';
        return `<div class="agy-item agy-saved${sel ? ' on' : ''}" data-url="${escapeHtml(it.url)}"><div style="height:74px;position:relative;display:flex;align-items:flex-end;padding:8px 12px;background:#141824">${pv}<div style="position:absolute;inset:0;background:rgba(6,8,14,.36);pointer-events:none"></div><span style="position:absolute;top:8px;left:10px;z-index:3;font-size:10px;font-weight:600;padding:2px 6px;border-radius:6px;background:#101522;${bs}">${t(vid ? 'badgeVid' : 'badgeImg')}</span><button type="button" class="agy-del" data-url="${escapeHtml(it.url)}" title="${escapeHtml(t('delMedia'))}">✕</button><span style="position:relative;z-index:3;font-size:12.5px;font-weight:600;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%">${escapeHtml(name)}</span></div><div style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:11.5px;color:#9ca3af">${escapeHtml(t(vid ? 'savedVid' : 'savedImg'))}</span><div>${sel ? CHECK_SVG : ''}</div></div></div>`;
      }).join('');

    grid.querySelectorAll('.agy-preset').forEach((el) => {
      el.onclick = () => {
        const n = el.dataset.name;
        const th = THEMES[n] || {};
        const hasMedia = vid ? Boolean(th.wallpaperVideo) : Boolean(th.wallpaper);
        if (hasMedia && typeof prepareRevealVeil === 'function') prepareRevealVeil();
        applyTheme(vid ? { themeName: n, bubbleName: n, customVideo: '', wpMode: 'video', wpEnabled: true } : { themeName: n, bubbleName: n, customWp: '', wpMode: 'image', wpEnabled: true });
        syncBadge();
        renderBgGrid();
        if (hasMedia) revealWhenReady(vid ? 'video' : 'image');
      };
    });
    grid.querySelectorAll('.agy-saved').forEach((el) => {
      const v = el.querySelector('.agy-vthumb');
      if (v) { el.onmouseenter = () => v.play().catch(() => {}); el.onmouseleave = () => v.pause(); }
      el.onclick = () => {
        if (typeof prepareRevealVeil === 'function') prepareRevealVeil();
        applyTheme(vid ? { wpMode: 'video', customVideo: el.dataset.url, wpEnabled: true } : { wpMode: 'image', customWp: el.dataset.url, wpEnabled: true });
        syncBadge();
        renderBgGrid();
        revealWhenReady(vid ? 'video' : 'image');
      };
    });
    grid.querySelectorAll('.agy-del').forEach((b) => {
      b.onclick = (e) => { e.stopPropagation(); deleteMedia(vid ? 'video' : 'image', b.dataset.url, msg); };
    });
  }

  const switchMode = (mode) => {
    browseMode = mode === 'video' ? 'video' : 'image';
    const seg = body.querySelector('#agy-mode-seg');
    seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.mode === browseMode));
    W.bindSlideTrack(seg, 'wpMode', (b) => switchMode(b.dataset.mode));
    msg.textContent = '';
    renderBgGrid();
  };

  syncLgPreview(st.liquidGlass, st.glassBlur);
  renderBgGrid();
  syncDialogGlass();
  body.querySelector('#agy-wp-on').onchange = (e) => { applyTheme({ wpEnabled: e.target.checked }); syncDialogGlass(); };
  body.querySelector('#agy-autotint-on').onchange = (e) => { applyTheme({ autoTint: e.target.checked }); syncDialogGlass(); };
  body.querySelector('#agy-m-img').onclick = () => switchMode('image');
  body.querySelector('#agy-m-vid').onclick = () => switchMode('video');
  W.bindSlideTrack(body.querySelector('#agy-mode-seg'), 'wpMode', (b) => switchMode(b.dataset.mode));
  body.querySelector('#agy-dim').oninput = (e) => {
    const v = parseInt(e.target.value, 10);
    body.querySelector('#agy-dim-v').textContent = `${v}%`;
    applyTheme({ dimming: v }, { debounceSave: true });
  };
  body.querySelector('#agy-lg-on').onchange = (e) => {
    const on = e.target.checked;
    applyTheme({ liquidGlass: on });
    syncDialogGlass();
    syncLgPreview(on, parseInt(body.querySelector('#agy-blur').value, 10));
  };
  body.querySelector('#agy-blur').oninput = (e) => {
    const v = parseInt(e.target.value, 10);
    body.querySelector('#agy-blur-v').textContent = `${v}px`;
    applyTheme({ glassBlur: v }, { debounceSave: true });
    syncDialogGlass();
    syncLgPreview(body.querySelector('#agy-lg-on').checked, v);
  };
  body.querySelector('#agy-wp-up').onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const vid = file.type?.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name || '');
    const kind = vid ? 'video' : 'image';
    msg.textContent = t(vid ? 'stLoadVid' : 'stLoadImg');
    const prep = vid ? file : await W.compressWallpaper(file, 2560);
    const up = await W.uploadMedia(prep, vid ? 'custom.mp4' : 'custom.webp');
    const url = up?.url || (vid ? URL.createObjectURL(prep) : await W.readAsDataUrl(prep));
    e.target.value = '';
    if (!url) { msg.textContent = t('stReadErr'); return; }
    const list = upsertSavedMedia(kind, { url, name: up?.name || prep.name, addedAt: Date.now() });
    if (typeof prepareRevealVeil === 'function') prepareRevealVeil();
    applyTheme(vid ? { wpMode: 'video', customVideo: url, savedVideos: list, wpEnabled: true } : { wpMode: 'image', customWp: url, savedImages: list, wpEnabled: true });
    render();
    const m = body.querySelector('#agy-bg-msg');
    if (m) m.textContent = t(vid ? (up?.duplicate ? 'stDupVid' : 'stSavedVid') : (up?.duplicate ? 'stDupImg' : 'stSavedImg'));
    revealWhenReady(kind);
  };
};
