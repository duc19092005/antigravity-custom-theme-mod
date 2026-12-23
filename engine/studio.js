// Custom Theme Studio shell & tab router (submodules live in engine/studio/*).
window.__AGY_LAZY_STUDIO__ = function(ctx) {
  const {
    THEMES, THEME_KEYS, DEFAULT_THEME_KEY,
    STORAGE_THEME, STORAGE_BUBBLE, STORAGE_INPUT, STORAGE_DIMMING,
    STORAGE_WP_ENABLED, STORAGE_WP_MODE, STORAGE_CUSTOM_WP, STORAGE_CUSTOM_VIDEO,
    STORAGE_TASK_VOICE_ENABLED, STORAGE_TASK_VOICE_VOL, STORAGE_CUSTOM_GREETINGS,
    STORAGE_USER_AVATAR, STORAGE_AGENT_AVATAR, STORAGE_GLASS_BLUR, STORAGE_LIQUID_GLASS, STORAGE_AUTO_TINT,
    STORAGE_AVATAR_SIZE, STORAGE_AVATAR_RADIUS, STORAGE_BOOT_INTRO,
    STORAGE_SKETCH_REVEAL, STORAGE_TAWA_GREETING,
    escapeHtml, canonicalMediaKey, isSameMediaUrl, getMediaLibrary,
    removeSavedMediaFromStore, getState, applyTheme, triggerSketchBloomReveal, prepareRevealVeil, isHostLightMode
  } = ctx;

  const DICT = window.__AGY_STUDIO_I18N__ || {};
  const ensureStyles = window.__AGY_STUDIO_STYLES__;
  const W = window.__AGY_STUDIO_WIDGETS__;
  const TABS = window.__AGY_STUDIO_TABS__ || {};

  const LANG_KEY = 'antigravity_studio_lang';
  const resetKeys = [
    STORAGE_CUSTOM_WP, STORAGE_CUSTOM_VIDEO, STORAGE_WP_MODE, STORAGE_USER_AVATAR,
    STORAGE_AGENT_AVATAR, STORAGE_GLASS_BLUR, STORAGE_LIQUID_GLASS, STORAGE_AUTO_TINT, STORAGE_AVATAR_SIZE,
    STORAGE_AVATAR_RADIUS, STORAGE_THEME, STORAGE_BUBBLE, STORAGE_INPUT, STORAGE_DIMMING,
    STORAGE_WP_ENABLED, STORAGE_BOOT_INTRO, STORAGE_SKETCH_REVEAL, STORAGE_TAWA_GREETING,
    STORAGE_TASK_VOICE_ENABLED, STORAGE_TASK_VOICE_VOL, STORAGE_CUSTOM_GREETINGS
  ];
  const importKeys = [
    'themeName', 'bubbleName', 'inputStyle', 'dimming', 'wpEnabled', 'wpMode',
    'customWp', 'customVideo', 'savedImages', 'savedVideos', 'taskVoices',
    'taskVoiceEnabled', 'taskVoiceVol', 'customGreetings', 'userAvatar',
    'agentAvatar', 'glassBlur', 'liquidGlass', 'autoTint', 'avatarSize', 'avatarRadius',
    'bootIntro', 'sketchReveal', 'tawaGreeting'
  ];

  let lang = 'vi';
  try { if (localStorage.getItem(LANG_KEY) === 'en') lang = 'en'; } catch (e) {}
  const t = (k) => (DICT[k] ? DICT[k][lang === 'en' ? 1 : 0] : k);
  const tip = (k, pos = '') => `<span class="agy-help${pos ? ' ' + pos : ''}" tabindex="0" data-tip="${escapeHtml(t(k))}">?</span>`;
  const row = (lblKey, tipKey, ctrl) => `<div class="agy-row"><div class="agy-row-l"><span>${escapeHtml(t(lblKey))}</span>${tipKey ? tip(tipKey, 'r') : ''}</div><div class="agy-row-c">${ctrl}</div></div>`;
  const card = (title, sub, inner, headRight = '', border = '') => `<div class="agy-card"${border ? ` style="border-color:${border}"` : ''}><div class="agy-head"><div><div class="agy-title">${title}</div><div class="agy-sub">${escapeHtml(sub)}</div></div>${headRight}</div>${inner}</div>`;

  function revealWhenReady(kind) {
    if (!getState().sketchReveal) return;
    const el = document.getElementById(kind === 'video' ? 'agy-live-bg-video' : 'agy-live-bg-img');
    if (!el) return;
    const expected = el.getAttribute('data-src') || '';
    if (!expected) {
      window.__AGY_REVEAL_PENDING__ = false;
      triggerSketchBloomReveal(true);
      return;
    }
    let fired = false;
    const run = () => {
      if (fired || el.getAttribute('data-src') !== expected) return;
      fired = true;
      requestAnimationFrame(() => {
        if (el.getAttribute('data-src') === expected) triggerSketchBloomReveal(false);
      });
    };
    setTimeout(() => { if (!fired) { window.__AGY_REVEAL_PENDING__ = false; triggerSketchBloomReveal(true); } }, 2500);
    if (kind === 'video') {
      if (el.readyState >= 2 && el.videoWidth > 0) run();
      else el.addEventListener('loadeddata', run, { once: true });
    } else {
      if (el.complete && el.naturalWidth > 0 && el.src === expected) run();
      else el.addEventListener('load', run, { once: true });
    }
  }

  function hideForPreview() {
    const bd = document.getElementById('agy-custom-theme-modal-backdrop');
    if (bd) bd.classList.remove('open');
    if (document.querySelector('.settings-modal-container')) {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }));
    }
  }

  function openModal() {
    if (typeof ensureStyles === 'function') ensureStyles();
    let bd = document.getElementById('agy-custom-theme-modal-backdrop');
    const closeModal = () => { if (bd) bd.classList.remove('open'); };
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'agy-custom-theme-modal-backdrop';
      bd.innerHTML = `
        <div id="agy-custom-theme-modal-dialog">
          <div id="agy-custom-theme-modal-header">
            <div style="display:flex;align-items:center;gap:10px">
              <span id="agy-studio-title" style="font-size:16px;font-weight:600;letter-spacing:-.2px"></span>
              <span id="agy-custom-theme-badge" style="font-size:11.5px;padding:2px 9px;border-radius:9999px;background:#1a1f2e;color:#a78bfa;font-weight:600;border:1px solid rgba(167,139,250,.35)"></span>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <div class="agy-seg agy-lang">
                <button type="button" data-lang="vi">VI</button>
                <button type="button" data-lang="en">EN</button>
              </div>
              <button id="agy-theme-modal-close-btn" class="agy-close" type="button" aria-label="Close">✕</button>
            </div>
          </div>
          <div id="agy-studio-tabs" class="agy-tabs"></div>
          <div id="agy-theme-modal-body" style="flex:1;min-height:0;min-width:0;overflow:hidden"></div>
        </div>`;
      document.body.appendChild(bd);
    }
    bd.onclick = (e) => { if (e.target === bd) closeModal(); };
    const closeBtn = bd.querySelector('#agy-theme-modal-close-btn');
    if (closeBtn) closeBtn.onclick = closeModal;
    try { window.__AGY_MODAL_AC__?.abort(); } catch (e) {}
    window.__AGY_MODAL_AC__ = new AbortController();
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && bd.classList.contains('open')) closeModal();
    }, { signal: window.__AGY_MODAL_AC__.signal });
    bd.style.display = 'flex';
    mountStudio(bd);
    requestAnimationFrame(() => bd.classList.add('open'));
  }

  function mountStudio(bd) {
    let tab = window.__AGY_STUDIO_TAB__ || 'bg';
    let lastRenderedTab = '';
    const tabsEl = bd.querySelector('#agy-studio-tabs');
    const body = bd.querySelector('#agy-theme-modal-body');
    let cachedHostPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    let lastLightHost = isHostLightMode();

    function syncDialogGlass() {
      const dlg = bd.querySelector('#agy-custom-theme-modal-dialog');
      if (!dlg) return;
      const st = getState();
      const th = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
      const on = Boolean(st.wpEnabled && st.liquidGlass);
      const isLightHost = isHostLightMode();
      if (isLightHost !== lastLightHost) {
        lastLightHost = isLightHost;
        cachedHostPrimary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
      }
      const pal = st.wpEnabled && st.autoTint ? window.__AGY_ACTIVE_PALETTE__ : null;
      const hostPrimary = cachedHostPrimary;
      const accent = pal
        ? (isLightHost ? pal.lightAccHex : pal.accHex)
        : (isLightHost && hostPrimary ? hostPrimary : (th.primary || hostPrimary || '#a78bfa'));
      bd.classList.toggle('agy-lg-bd', on);
      dlg.classList.toggle('agy-lg', on);
      dlg.classList.toggle('agy-light', Boolean(th.isLight || isLightHost));
      dlg.style.setProperty('--agy-lg-blur', `${Math.max(0, Math.min(24, st.glassBlur || 0))}px`);
      dlg.style.setProperty('--agy-accent', accent);
      const sw = bd.querySelector('#agy-auto-swatches');
      if (sw) {
        if (pal) {
          sw.innerHTML = `<span class="agy-dot" style="background:${pal.darkHex}"></span><span class="agy-dot" style="background:${pal.surfHex}"></span><span class="agy-dot" style="background:${isLightHost ? pal.lightAccHex : pal.accHex}"></span><span>${escapeHtml(t('paletteAuto'))}</span>`;
        } else {
          sw.innerHTML = `<span class="agy-dot" style="background:${accent}"></span><span>${escapeHtml(t('paletteOff'))}</span>`;
        }
      }
    }
    window.__AGY_SYNC_STUDIO_TINT__ = syncDialogGlass;

    function syncBadge() {
      syncDialogGlass();
      const isVid = getState().wpMode === 'video';
      const builtIn = THEME_KEYS.filter((n) => Boolean(THEMES[n]?.wallpaperVideo || THEMES[n]?.mediaType === 'video') === isVid).length;
      const saved = getMediaLibrary(isVid ? 'video' : 'image').length;
      const badge = document.getElementById('agy-custom-theme-badge');
      if (badge) badge.textContent = `${builtIn + saved} ${t(isVid ? 'unitVideo' : 'unitImage')}`;
    }

    function syncHeader(rebuildTabs = true) {
      bd.querySelector('#agy-studio-title').textContent = t('title');
      const pickLang = (b) => {
        lang = b.dataset.lang === 'en' ? 'en' : 'vi';
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        syncHeader(true);
        render();
      };
      bd.querySelectorAll('.agy-lang button').forEach((b) => {
        b.classList.toggle('on', b.dataset.lang === lang);
        b.onclick = () => pickLang(b);
      });
      W.bindSlideTrack(bd.querySelector('.agy-lang'), 'lang', pickLang);
      const list = [['bg', 'tabBg'], ['ui', 'tabUi'], ['audio', 'tabAudio'], ['backup', 'tabBackup']];
      const pickTab = (b) => {
        if (b.dataset.tab === tab) return;
        tab = window.__AGY_STUDIO_TAB__ = b.dataset.tab;
        tabsEl.querySelectorAll('.agy-tab').forEach((x) => x.classList.toggle('on', x.dataset.tab === tab));
        W.bindSlideTrack(tabsEl, 'tabs', pickTab);
        render();
      };
      if (rebuildTabs || !tabsEl.querySelector('.agy-tab')) {
        tabsEl.innerHTML = list.map(([id, key]) => `<button type="button" class="agy-tab${id === tab ? ' on' : ''}" data-tab="${id}">${escapeHtml(t(key))}</button>`).join('');
        tabsEl.querySelectorAll('.agy-tab').forEach((b) => { b.onclick = () => pickTab(b); });
      } else {
        tabsEl.querySelectorAll('.agy-tab').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
      }
      W.bindSlideTrack(tabsEl, 'tabs', pickTab);
      syncBadge();
    }

    async function deleteMedia(kind, url, statusEl) {
      const base = String(window.__AGY_MEDIA_BASE_URL__ || '').replace(/\/+$/, '');
      if (base && canonicalMediaKey(url).startsWith('user_media/')) {
        try {
          const r = await fetch(`${base}/delete_media`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url })
          });
          if (r.ok) { const j = await r.json(); if (j?.media) window.__AGY_USER_MEDIA__ = j.media; }
        } catch (e) {}
      }
      const next = removeSavedMediaFromStore(kind, url);
      const st = getState();
      const patch = kind === 'video' ? { savedVideos: next } : kind === 'audio' ? { taskVoices: next } : { savedImages: next };
      if (kind === 'video' && isSameMediaUrl(st.customVideo, url)) patch.customVideo = '';
      if (kind === 'image' && isSameMediaUrl(st.customWp, url)) patch.customWp = '';
      applyTheme(patch);
      if (statusEl) statusEl.textContent = t(kind === 'video' ? 'stDelVid' : kind === 'audio' ? 'stDelVoice' : 'stDelImg');
      render();
    }

    const tabCtx = { body, t, tip, row, card, syncBadge, syncDialogGlass, deleteMedia, hideForPreview, revealWhenReady, prepareRevealVeil, render, resetKeys, importKeys, ctx, W };

    function render() {
      syncBadge();
      const tabChanged = tab !== lastRenderedTab;
      const prevScroll = !tabChanged ? (body.querySelector('.agy-scroll')?.scrollTop || 0) : 0;
      lastRenderedTab = tab;
      (TABS[tab] || TABS.bg)(tabCtx);
      W.bindDragSwitches(body);
      const sc = body.querySelector('.agy-scroll');
      if (sc) {
        if (tabChanged) sc.classList.add('anim');
        else if (prevScroll > 0) sc.scrollTop = prevScroll;
      }
    }

    syncHeader(true);
    render();

    const base = String(window.__AGY_MEDIA_BASE_URL__ || '').replace(/\/+$/, '');
    if (base) {
      fetch(`${base}/user_media_list`).then((r) => r.ok ? r.json() : null).then((j) => {
        if (!j?.ok) return;
        window.__AGY_USER_MEDIA__ = {
          images: Array.isArray(j.images) ? j.images : [],
          videos: Array.isArray(j.videos) ? j.videos : [],
          audios: Array.isArray(j.audios) ? j.audios : []
        };
        if (document.body.contains(bd)) render();
      }).catch(() => {});
    }
  }

  openModal();
};
