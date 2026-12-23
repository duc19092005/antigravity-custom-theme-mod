// Chat UI tab (Avatars, User Bubble, Composer Style) for Custom Theme Studio.
window.__AGY_STUDIO_TABS__ = window.__AGY_STUDIO_TABS__ || {};
window.__AGY_STUDIO_TABS__.ui = function renderInterfaceTab(s) {
  const { body, t, tip, row, card, render, ctx, W } = s;
  const { THEMES, THEME_KEYS, DEFAULT_THEME_KEY, CHECK_SVG, INPUT_STYLES, escapeHtml, getState, applyTheme, isHostLightMode } = ctx;
  const st = getState();
  const th = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
  const uAv = st.userAvatar === 'none' ? '' : (st.userAvatar || th.userAvatar || '');
  const aAv = st.agentAvatar === 'none' ? '' : (st.agentAvatar || th.agentAvatar || '');
  const isLightNow = isHostLightMode();
  const avBox = (id, url, fb, col) => `<div id="${id}" style="width:30px;height:30px;border-radius:${st.avatarRadius}%;border:1.5px solid ${col};background:${isLightNow ? '#e2e8f0' : '#191e2c'} ${url ? `url('${url}') center/cover no-repeat` : ''};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:${isLightNow ? '#334155' : '#9ca3af'}">${url ? '' : fb}</div>`;
  const pvBg = isLightNow ? '#f1f5f9' : '#10131e';
  const pvText = isLightNow ? '#1e2436' : '#f4f4f5';
  const pvMuted = isLightNow ? '#64748b' : '#9ca3af';

  const bubbles = THEME_KEYS.map((n) => {
    const item = THEMES[n], sel = n === st.bubbleName;
    const bFrame = isLightNow ? `color-mix(in srgb, ${item.primary} 36%, rgba(15,23,42,.16))` : (item.frameBg || item.primary);
    const bInner = isLightNow ? 'rgba(255,255,255,.90)' : (item.bg || '#10131e');
    const bGlow = isLightNow ? '0 3px 10px rgba(15,23,42,.08)' : `0 4px 14px rgba(0,0,0,.45), 0 0 10px ${item.glow || 'transparent'}`;
    const stTop = item.isOrnament ? Math.round((item.stickerTop || -15) * 0.85) : Math.round((item.stickerTop || 0) * 0.74);
    const stW = Math.round((item.stickerW || 0) * 0.78);
    const stH = Math.round((item.stickerH || 0) * 0.8);
    return `
      <div class="agy-item agy-bub${sel ? ' on' : ''}" data-name="${escapeHtml(n)}" style="padding:18px 14px 12px">
        <div style="display:flex;justify-content:center;margin:4px 0 10px">
          <div style="position:relative;width:192px;height:42px;padding:1.5px;border-radius:11px;background:${bFrame};box-shadow:${bGlow}">
            <div style="position:relative;width:100%;height:100%;border-radius:9.5px;background:${bInner};display:flex;align-items:center;padding:0 14px;font-size:13px;font-weight:500;color:${pvText}">
              ${item.sticker ? `<div style="position:absolute;top:${stTop}px;right:8px;width:${stW}px;height:${stH}px;background:url('${item.sticker}') center/contain no-repeat;pointer-events:none"></div>` : ''}
              Hello Cosmic
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:13px;font-weight:500">${escapeHtml(n)}</span><div>${sel ? CHECK_SVG : ''}</div>
        </div>
      </div>`;
  }).join('');

  const activeBub = THEMES[st.bubbleName] || th;
  const inputs = Object.entries(INPUT_STYLES).map(([k, it]) => {
    const sel = k === st.inputStyle;
    const bCol = k === 'double_gold' ? (isLightNow ? '#d97706' : '#f59e0b') : activeBub.primary;
    const outerBg = k === 'double_gold'
      ? (isLightNow ? 'rgba(217,119,6,.65)' : 'rgba(245,158,11,.75)')
      : (isLightNow ? `color-mix(in srgb, ${activeBub.primary} 36%, rgba(15,23,42,.16))` : (activeBub.frameBg || activeBub.primary));
    const inpBg = k === 'glass'
      ? (isLightNow ? 'rgba(255,255,255,.68)' : (activeBub.inputGlassBg || 'rgba(12,15,24,.55)'))
      : k === 'double_gold'
      ? (isLightNow ? 'rgba(255,251,235,.92)' : 'rgba(32,22,16,.92)')
      : (isLightNow ? 'rgba(255,255,255,.90)' : (activeBub.inputCardBg || pvBg));
    const showSticker = k !== 'minimal' && Boolean(activeBub.sticker);
    const stStyle = activeBub.isOrnament ? 'top:-12px;right:10px;width:72px;height:22px' : 'top:-20px;right:10px;width:30px;height:26px';
    return `
      <div class="agy-item agy-inp${sel ? ' on' : ''}" data-style="${escapeHtml(k)}" style="padding:16px 14px 12px;display:flex;flex-direction:column;gap:10px">
        <div style="position:relative;margin-top:6px;padding:1.5px;border-radius:10px;background:${outerBg}">
          ${showSticker ? `<div style="position:absolute;${stStyle};background:url('${activeBub.sticker}') center/contain no-repeat;pointer-events:none"></div>` : ''}
          <div style="border-radius:8.5px;background:${inpBg};padding:8px 12px;font-size:12px;color:${pvMuted};display:flex;justify-content:space-between">
            <span>${escapeHtml(t('phComposer'))}</span>
            <span style="color:${bCol};font-weight:600">${escapeHtml(t('lblSend'))}</span>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div><div style="font-size:13px;font-weight:500">${escapeHtml(it.label)}</div><div style="font-size:11.5px;color:${pvMuted}">${escapeHtml(it.desc)}</div></div>
          <div>${sel ? CHECK_SVG : ''}</div>
        </div>
      </div>`;
  }).join('');

  body.innerHTML = `<div class="agy-scroll">
    ${card(escapeHtml(t('secAvatar')), t('subAvatar'),
      row('lblUserAv', 'tipUserAv', `${avBox('agy-uav', uAv, 'U', '#a78bfa')}<label class="agy-btn">${escapeHtml(t('btnChoose'))}<input id="agy-uav-up" type="file" accept="image/*" style="display:none"></label><button id="agy-uav-off" type="button" class="agy-btn">${escapeHtml(t('btnOff'))}</button>`) +
      row('lblAgentAv', 'tipAgentAv', `${avBox('agy-aav', aAv, 'AI', '#38bdf8')}<label class="agy-btn">${escapeHtml(t('btnChoose'))}<input id="agy-aav-up" type="file" accept="image/*" style="display:none"></label><button id="agy-aav-off" type="button" class="agy-btn">${escapeHtml(t('btnOff'))}</button>`) +
      row('lblAvSize', 'tipAvSize', `<input id="agy-avs" class="agy-rng" type="range" min="22" max="52" value="${st.avatarSize}"><span id="agy-avs-v" class="agy-val">${st.avatarSize}px</span>`) +
      row('lblAvRad', 'tipAvRad', `<input id="agy-avr" class="agy-rng" type="range" min="0" max="50" value="${st.avatarRadius}"><span id="agy-avr-v" class="agy-val">${st.avatarRadius}%</span>`))}
    ${card(`${escapeHtml(t('secBubble'))} ${tip('tipBubble', 'r')}`, t('subBubble'), `<div class="agy-grid">${bubbles}</div>`)}
    ${card(`${escapeHtml(t('secComposer'))} ${tip('tipComposer', 'r')}`, t('subComposer'), `<div class="agy-grid">${inputs}</div>`)}
  </div>`;

  body.querySelector('#agy-uav-up').onchange = async (e) => { const f = e.target.files?.[0]; if (f) { applyTheme({ userAvatar: await W.compressAvatar(f) }); render(); } };
  body.querySelector('#agy-uav-off').onclick = () => { applyTheme({ userAvatar: 'none' }); render(); };
  body.querySelector('#agy-aav-up').onchange = async (e) => { const f = e.target.files?.[0]; if (f) { applyTheme({ agentAvatar: await W.compressAvatar(f) }); render(); } };
  body.querySelector('#agy-aav-off').onclick = () => { applyTheme({ agentAvatar: 'none' }); render(); };
  body.querySelector('#agy-avs').oninput = (e) => {
    const v = parseInt(e.target.value, 10);
    body.querySelector('#agy-avs-v').textContent = `${v}px`;
    applyTheme({ avatarSize: v }, { debounceSave: true });
  };
  body.querySelector('#agy-avr').oninput = (e) => {
    const v = parseInt(e.target.value, 10);
    body.querySelector('#agy-avr-v').textContent = `${v}%`;
    body.querySelector('#agy-uav').style.borderRadius = `${v}%`;
    body.querySelector('#agy-aav').style.borderRadius = `${v}%`;
    applyTheme({ avatarRadius: v }, { debounceSave: true });
  };
  body.querySelectorAll('.agy-bub').forEach((el) => { el.onclick = () => { applyTheme({ bubbleName: el.dataset.name }); render(); }; });
  body.querySelectorAll('.agy-inp').forEach((el) => { el.onclick = () => { applyTheme({ inputStyle: el.dataset.style }); render(); }; });
};
