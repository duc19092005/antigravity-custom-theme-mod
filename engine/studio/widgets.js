// Reusable interactive widgets & media helpers for Custom Theme Studio.
window.__AGY_STUDIO_WIDGETS__ = (function() {
  const readAsDataUrl = (file) => new Promise((res) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result || ''));
    r.onerror = () => res('');
    r.readAsDataURL(file);
  });

  async function compressAvatar(file) {
    const raw = await readAsDataUrl(file);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const s = 192, c = document.createElement('canvas');
          c.width = c.height = s;
          const side = Math.min(img.naturalWidth || s, img.naturalHeight || s);
          const sx = Math.max(0, Math.floor(((img.naturalWidth || s) - side) / 2));
          const sy = Math.max(0, Math.floor(((img.naturalHeight || s) - side) / 2));
          c.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, s, s);
          const out = c.toDataURL('image/webp', 0.88);
          resolve(out.startsWith('data:image/webp') ? out : c.toDataURL('image/png'));
        } catch (e) { resolve(raw); }
      };
      img.onerror = () => resolve(raw);
      img.src = raw;
    });
  }

  function compressWallpaper(file, maxDim = 2560) {
    if (!file || typeof URL?.createObjectURL !== 'function') return Promise.resolve(file);
    if (/^(image\/gif|image\/svg\+xml)$/i.test(file.type || '') || /\.(gif|svg)$/i.test(file.name || '')) {
      return Promise.resolve(file);
    }
    return new Promise((resolve) => {
      const objUrl = URL.createObjectURL(file);
      const img = new Image();
      const done = (f) => { try { URL.revokeObjectURL(objUrl); } catch (e) {} resolve(f); };
      img.onload = () => {
        const w = img.naturalWidth || 0, h = img.naturalHeight || 0, max = Math.max(w, h);
        if (!max || (max <= maxDim && file.size <= 1.5 * 1024 * 1024)) return done(file);
        const sc = max > maxDim ? maxDim / max : 1;
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * sc));
        c.height = Math.max(1, Math.round(h * sc));
        const c2d = c.getContext('2d');
        if (!c2d || typeof c.toBlob !== 'function') return done(file);
        c2d.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((blob) => {
          c.width = c.height = 0;
          if (blob && blob.size > 0 && (max > maxDim || blob.size < file.size)) {
            const base = String(file.name || 'wallpaper').replace(/\.[^.]+$/, '');
            done(new File([blob], `${base}.webp`, { type: 'image/webp' }));
          } else done(file);
        }, 'image/webp', 0.88);
      };
      img.onerror = () => done(file);
      img.src = objUrl;
    });
  }

  async function uploadMedia(file, fallback) {
    const base = String(window.__AGY_MEDIA_BASE_URL__ || '').replace(/\/+$/, '');
    if (!base) return null;
    try {
      const r = await fetch(`${base}/upload?name=${encodeURIComponent(file.name || fallback)}`, {
        method: 'POST',
        headers: { 'Content-Type': file.type || 'application/octet-stream' },
        body: file
      });
      if (r.ok) { const j = await r.json(); if (j?.url) return j; }
    } catch (e) {}
    return null;
  }

  function bindSlideTrack(track, key, onPick) {
    if (!track) return;
    const btns = Array.from(track.querySelectorAll('button'));
    if (!btns.length) return;
    let thumb = track.querySelector('.agy-thumb');
    if (!thumb) {
      thumb = document.createElement('span');
      thumb.className = 'agy-thumb';
      track.prepend(thumb);
    }
    const cache = window.__AGY_THUMB_POS__ || (window.__AGY_THUMB_POS__ = {});
    const setPos = (x, w, instant) => {
      if (instant) thumb.style.transition = 'none';
      thumb.style.width = `${w}px`;
      thumb.style.transform = `translate3d(${x}px,0,0)`;
      if (instant) { void thumb.offsetWidth; thumb.style.transition = ''; }
    };
    const activeBtn = btns.find((b) => b.classList.contains('on')) || btns[0];
    const targetX = activeBtn.offsetLeft, targetW = activeBtn.offsetWidth;
    const prev = cache[key];
    if (prev && (prev.x !== targetX || prev.w !== targetW)) {
      setPos(prev.x, prev.w, true);
      setPos(targetX, targetW, false);
    } else {
      setPos(targetX, targetW, true);
    }
    cache[key] = { x: targetX, w: targetW };

    track.onpointerdown = (e) => {
      if (e.button !== 0) return;
      const startX = e.clientX;
      const trackRect = track.getBoundingClientRect();
      const curBtn = btns.find((b) => b.classList.contains('on')) || btns[0];
      const metrics = btns.map((b) => ({ el: b, x: b.offsetLeft, w: b.offsetWidth, c: b.offsetLeft + b.offsetWidth / 2 }));
      let dragged = false, curX = curBtn.offsetLeft, curW = curBtn.offsetWidth;
      const interpAt = (localX) => {
        if (localX <= metrics[0].c) return { x: metrics[0].x, w: metrics[0].w, idx: 0 };
        const last = metrics.length - 1;
        if (localX >= metrics[last].c) return { x: metrics[last].x, w: metrics[last].w, idx: last };
        for (let i = 0; i < last; i++) {
          const a = metrics[i], b = metrics[i + 1];
          if (localX >= a.c && localX <= b.c) {
            const p = (localX - a.c) / Math.max(1, b.c - a.c);
            return { x: a.x + (b.x - a.x) * p, w: a.w + (b.w - a.w) * p, idx: p < 0.5 ? i : i + 1 };
          }
        }
        return { x: curBtn.offsetLeft, w: curBtn.offsetWidth, idx: 0 };
      };
      const onMove = (ev) => {
        if (!dragged && Math.abs(ev.clientX - startX) < 3) return;
        if (!dragged) { dragged = true; thumb.classList.add('drag'); }
        const localX = ev.clientX - trackRect.left + track.scrollLeft;
        const pos = interpAt(localX);
        curX = pos.x; curW = pos.w;
        thumb.style.width = `${curW}px`;
        thumb.style.transform = `translate3d(${curX}px,0,0) scale(1.03)`;
      };
      const onUp = (ev) => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        if (!dragged) return;
        thumb.classList.remove('drag');
        const localX = ev.clientX - trackRect.left + track.scrollLeft;
        const best = metrics[interpAt(localX).idx].el;
        cache[key] = { x: curX, w: curW };
        if (best !== curBtn) onPick(best);
        else { setPos(best.offsetLeft, best.offsetWidth, false); cache[key] = { x: best.offsetLeft, w: best.offsetWidth }; }
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    };
  }

  function bindDragSwitches(root) {
    root.querySelectorAll('.agy-chk').forEach((chk) => {
      if (chk.dataset.dragBound) return;
      chk.dataset.dragBound = '1';
      chk.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const startX = e.clientX, startOn = chk.checked, base = startOn ? 14 : 0;
        let dragged = false, nextOn = startOn;
        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          if (!dragged && Math.abs(dx) < 3) return;
          if (!dragged) { dragged = true; chk.classList.add('dragging'); }
          const kx = Math.max(0, Math.min(14, base + dx));
          chk.style.setProperty('--kx', `${kx}px`);
          nextOn = kx >= 7;
          chk.classList.toggle('drag-on', nextOn);
          chk.classList.toggle('drag-off', !nextOn);
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          if (!dragged) return;
          chk.classList.remove('dragging', 'drag-on', 'drag-off');
          chk.style.removeProperty('--kx');
          const blockClick = (ce) => { ce.preventDefault(); ce.stopPropagation(); };
          chk.addEventListener('click', blockClick, { capture: true, once: true });
          setTimeout(() => chk.removeEventListener('click', blockClick, { capture: true }), 50);
          if (nextOn !== chk.checked) {
            chk.checked = nextOn;
            chk.dispatchEvent(new Event('change', { bubbles: true }));
          }
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });
  }

  return { readAsDataUrl, compressAvatar, compressWallpaper, uploadMedia, bindSlideTrack, bindDragSwitches };
})();
