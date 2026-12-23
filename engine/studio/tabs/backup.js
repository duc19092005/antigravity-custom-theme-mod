// Backup (Export/Import JSON & Reset Defaults) tab for Custom Theme Studio.
window.__AGY_STUDIO_TABS__ = window.__AGY_STUDIO_TABS__ || {};
window.__AGY_STUDIO_TABS__.backup = function renderBackupTab(s) {
  const { body, t, tip, card, syncBadge, render, resetKeys, importKeys, ctx } = s;
  const { THEMES, DEFAULT_THEME_KEY, escapeHtml, getState, applyTheme, syncEmptyGreeting } = ctx;

  body.innerHTML = `<div class="agy-scroll">
    ${card(escapeHtml(t('secBackup')), t('subBackup'),
      `<div class="agy-row" style="flex-direction:column;align-items:stretch;gap:10px">
        <div class="agy-row-l"><span>${escapeHtml(t('lblImport'))}</span>${tip('tipImport', 'r')}</div>
        <textarea id="agy-imp-ta" class="agy-ta" rows="5" style="font-family:ui-monospace,monospace;font-size:12px" placeholder="${escapeHtml(t('phImport'))}"></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span id="agy-imp-err" style="font-size:12px;color:#fca5a5"></span>
          <button id="agy-imp-ok" type="button" class="agy-btn pri">${escapeHtml(t('btnApply'))}</button>
        </div>
      </div>`,
      `<div class="agy-row-c"><button id="agy-exp" type="button" class="agy-btn">${escapeHtml(t('btnExport'))}</button>${tip('tipExport', 'l')}</div>`)}
    ${card(`<span style="color:#fca5a5">${escapeHtml(t('secReset'))}</span> ${tip('tipReset', 'r')}`, t('subReset'), '',
      `<div class="agy-row-c"><span id="agy-rst-msg" class="agy-msg"></span><button id="agy-rst" type="button" class="agy-btn dng">${escapeHtml(t('btnReset'))}</button></div>`,
      'rgba(239,68,68,.25)')}
  </div>`;

  const exp = body.querySelector('#agy-exp'), ta = body.querySelector('#agy-imp-ta');
  exp.onclick = () => {
    const json = JSON.stringify(getState(), null, 2);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(json).then(() => {
        exp.textContent = t('btnCopied');
        setTimeout(() => { exp.textContent = t('btnExport'); }, 1500);
      }).catch(() => { ta.value = json; ta.select(); });
    } else { ta.value = json; ta.select(); }
  };
  body.querySelector('#agy-imp-ok').onclick = () => {
    try {
      const parsed = JSON.parse(ta.value.trim());
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('JSON object required');
      const out = {};
      importKeys.forEach((k) => { if (parsed[k] !== undefined) out[k] = parsed[k]; });
      applyTheme(out);
      render();
    } catch (e) { body.querySelector('#agy-imp-err').textContent = t('stBadJson') + e.message; }
  };
  body.querySelector('#agy-rst').onclick = () => {
    resetKeys.forEach((k) => { try { localStorage.removeItem(k); } catch (e) {} });
    const def = THEMES[DEFAULT_THEME_KEY] || {};
    applyTheme({
      themeName: DEFAULT_THEME_KEY, bubbleName: DEFAULT_THEME_KEY, inputStyle: 'sync',
      dimming: 69, wpEnabled: true, wpMode: def.wallpaperVideo ? 'video' : 'image',
      customWp: '', customVideo: '', taskVoiceEnabled: true, taskVoiceVol: 85,
      customGreetings: [], userAvatar: '', agentAvatar: '', glassBlur: 3, liquidGlass: false,
      avatarSize: 32, avatarRadius: 50, bootIntro: true, sketchReveal: true, tawaGreeting: true
    });
    window.__AGY_GREETING_NEED_FRESH__ = true;
    syncEmptyGreeting();
    syncBadge();
    body.querySelector('#agy-rst-msg').textContent = t('stReset');
  };
};
