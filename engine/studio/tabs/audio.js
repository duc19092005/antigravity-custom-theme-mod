// Audio, Boot HUD & Custom Greetings tab for Custom Theme Studio.
window.__AGY_STUDIO_TABS__ = window.__AGY_STUDIO_TABS__ || {};
window.__AGY_STUDIO_TABS__.audio = function renderAudioTab(s) {
  const { body, t, tip, row, card, deleteMedia, hideForPreview, render, ctx, W } = s;
  const { escapeHtml, getMediaLibrary, upsertSavedMedia, normalizeGreetingLines, getState, applyTheme, syncEmptyGreeting, playOneShotTaskAudio, playRandomTaskVoice, mountBootSequence, triggerSketchBloomReveal } = ctx;
  const st = getState();
  const voices = getMediaLibrary('audio');
  const vList = voices.length ? voices.map((v, i) => `
    <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.08);background:#0d1017">
      <span style="font-size:11px;color:#a78bfa;min-width:20px;font-weight:600">#${i + 1}</span>
      <span style="flex:1;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(v.name)}</span>
      <button type="button" class="agy-btn agy-vp" data-url="${escapeHtml(v.url)}" style="padding:3px 8px;font-size:11px">▶</button>
      <button type="button" class="agy-btn dng agy-vd" data-url="${escapeHtml(v.url)}" style="padding:3px 8px;font-size:11px">✕</button>
    </div>`).join('') : `<div style="font-size:12px;color:#8b92a5;padding:4px 2px">${escapeHtml(t('emptyVoice'))}</div>`;

  body.innerHTML = `<div class="agy-scroll">
    ${card(escapeHtml(t('secEffects')), t('subEffects'),
      row('lblBoot', 'tipBoot', `<button id="agy-rp-boot" type="button" class="agy-btn">${escapeHtml(t('btnReplayBoot'))}</button><input id="agy-boot" class="agy-chk" type="checkbox"${st.bootIntro ? ' checked' : ''}>`) +
      row('lblSketch', 'tipSketch', `<button id="agy-rp-sk" type="button" class="agy-btn">${escapeHtml(t('btnReplaySketch'))}</button><input id="agy-sk" class="agy-chk" type="checkbox"${st.sketchReveal ? ' checked' : ''}>`) +
      row('lblGreeting', 'tipGreeting', `<input id="agy-grt" class="agy-chk" type="checkbox"${st.tawaGreeting ? ' checked' : ''}>`),
      '<span id="agy-au-msg" class="agy-msg"></span>')}
    ${card(escapeHtml(t('secVoice')), t('subVoice'),
      row('lblVoice', 'tipVoice', `<input id="agy-tv-on" class="agy-chk" type="checkbox"${st.taskVoiceEnabled ? ' checked' : ''}>`) +
      row('lblVol', 'tipVol', `<input id="agy-tv-vol" class="agy-rng" type="range" min="0" max="100" value="${st.taskVoiceVol}"><span id="agy-tv-v" class="agy-val">${st.taskVoiceVol}%</span>`) +
      `<div style="display:flex;flex-direction:column;gap:6px;max-height:140px;overflow-y:auto">${vList}</div>`,
      `<div class="agy-row-c"><button id="agy-tv-test" type="button" class="agy-btn">${escapeHtml(t('btnTest'))}</button><label class="agy-btn pri">${escapeHtml(t('btnAddVoice'))}<input id="agy-tv-up" type="file" multiple accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac" style="display:none"></label>${tip('tipAddVoice', 'l')}</div>`)}
    ${card(`${escapeHtml(t('secGreeting'))} ${tip('tipGreetingLines', 'r')}`, t('subGreeting'),
      `<textarea id="agy-g-ta" class="agy-ta" rows="4" placeholder="${escapeHtml(t('phGreeting'))}">${escapeHtml((st.customGreetings || []).join('\n'))}</textarea>
       <div style="display:flex;justify-content:flex-end;gap:8px">
         <button id="agy-g-clr" type="button" class="agy-btn">${escapeHtml(t('btnClear'))}</button>
         <button id="agy-g-save" type="button" class="agy-btn pri">${escapeHtml(t('btnSave'))}</button>
       </div>`,
      '<span id="agy-g-msg" class="agy-msg"></span>')}
  </div>`;

  const msg = body.querySelector('#agy-au-msg');
  body.querySelector('#agy-boot').onchange = (e) => applyTheme({ bootIntro: e.target.checked });
  body.querySelector('#agy-sk').onchange = (e) => applyTheme({ sketchReveal: e.target.checked });
  body.querySelector('#agy-grt').onchange = (e) => applyTheme({ tawaGreeting: e.target.checked });
  body.querySelector('#agy-rp-boot').onclick = () => { hideForPreview(); mountBootSequence(true); };
  body.querySelector('#agy-rp-sk').onclick = () => { hideForPreview(); setTimeout(() => triggerSketchBloomReveal(false), 120); };
  body.querySelector('#agy-tv-on').onchange = (e) => applyTheme({ taskVoiceEnabled: e.target.checked });
  body.querySelector('#agy-tv-vol').oninput = (e) => {
    const v = parseInt(e.target.value, 10);
    body.querySelector('#agy-tv-v').textContent = `${v}%`;
    applyTheme({ taskVoiceVol: v }, { debounceSave: true });
  };
  body.querySelector('#agy-tv-test').onclick = () => playRandomTaskVoice(true);
  body.querySelector('#agy-tv-up').onchange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let next = getMediaLibrary('audio');
    for (const f of files) {
      const up = await W.uploadMedia(f, 'task_voice.mp3');
      const url = up?.url || await W.readAsDataUrl(f);
      if (url) next = upsertSavedMedia('audio', { url, name: up?.name || f.name, addedAt: Date.now() });
    }
    e.target.value = '';
    applyTheme({ taskVoices: next, taskVoiceEnabled: true });
    render();
  };
  body.querySelectorAll('.agy-vp').forEach((b) => { b.onclick = () => playOneShotTaskAudio(b.dataset.url, getState().taskVoiceVol); });
  body.querySelectorAll('.agy-vd').forEach((b) => { b.onclick = () => deleteMedia('audio', b.dataset.url, msg); });
  body.querySelector('#agy-g-save').onclick = () => {
    const lines = normalizeGreetingLines(body.querySelector('#agy-g-ta').value.split(/\r?\n/));
    applyTheme({ customGreetings: lines, tawaGreeting: true });
    window.__AGY_GREETING_NEED_FRESH__ = true;
    syncEmptyGreeting();
    body.querySelector('#agy-g-msg').textContent = lines.length ? `${t('btnSave')} (${lines.length})` : t('stGreetClear');
  };
  body.querySelector('#agy-g-clr').onclick = () => {
    body.querySelector('#agy-g-ta').value = '';
    applyTheme({ customGreetings: [] });
    window.__AGY_GREETING_NEED_FRESH__ = true;
    syncEmptyGreeting();
    body.querySelector('#agy-g-msg').textContent = t('stGreetClear');
  };
};
