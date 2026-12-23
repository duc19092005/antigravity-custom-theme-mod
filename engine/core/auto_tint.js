// Automatic color-palette extraction from active wallpaper image or live video.
window.__AGY_CORE_AUTOTINT__ = (() => {
  const cache = new Map();
  const pending = new Set();
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }

  function hslToRgb(h, s, l) {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return [
      Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      Math.round(hue2rgb(p, q, h) * 255),
      Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    ];
  }

  const toHex = ([r, g, b]) => '#' + [r, g, b].map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0')).join('');

  function extractFromSource(el) {
    try {
      const c = document.createElement('canvas');
      c.width = 24; c.height = 14;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(el, 0, 0, 24, 14);
      const data = ctx.getImageData(0, 0, 24, 14).data;
      let sr = 0, sg = 0, sb = 0, wSum = 0;
      let bestScore = -1, bestRgb = [139, 92, 246];
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 120) continue;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const [, s, l] = rgbToHsl(r, g, b);
        const w = 0.35 + s * 1.4;
        sr += r * w; sg += g * w; sb += b * w; wSum += w;
        const score = s * (1.2 - Math.abs(l - 0.54) * 1.8) * (l > 0.14 && l < 0.88 ? 1 : 0.25);
        if (score > bestScore) { bestScore = score; bestRgb = [r, g, b]; }
      }
      if (!wSum) return null;
      const avg = [sr / wSum, sg / wSum, sb / wSum];
      const [dh, ds] = rgbToHsl(avg[0], avg[1], avg[2]);
      const [ah, as] = rgbToHsl(bestRgb[0], bestRgb[1], bestRgb[2]);
      const useH = ds < 0.08 && as > 0.15 ? ah : dh;
      const darkBase = hslToRgb(useH, clamp(ds * 0.9, 0.22, 0.52), 0.09);
      const darkSurf = hslToRgb(useH, clamp(ds * 0.85, 0.20, 0.46), 0.13);
      const darkAcc = hslToRgb(ah, clamp(Math.max(as, 0.45), 0.45, 0.82), 0.68);
      const lightBase = hslToRgb(useH, clamp(ds * 0.55, 0.12, 0.30), 0.95);
      const lightAcc = hslToRgb(ah, clamp(Math.max(as, 0.48), 0.48, 0.78), 0.40);
      return {
        darkBase, darkSurf, darkAcc,
        lightBase, lightAcc,
        darkHex: toHex(darkBase),
        surfHex: toHex(darkSurf),
        accHex: toHex(darkAcc),
        lightAccHex: toHex(lightAcc)
      };
    } catch (e) {
      return null;
    }
  }

  function sampleMedia(url, isVideo, onReady) {
    if (!url) return null;
    if (cache.has(url)) return cache.get(url);
    const liveEl = document.getElementById(isVideo ? 'agy-live-bg-video' : 'agy-live-bg-img');
    const sameSrc = Boolean(liveEl && liveEl.getAttribute('data-src') === url);
    if (sameSrc) {
      const ready = isVideo ? (liveEl.readyState >= 2 && liveEl.videoWidth > 0) : (liveEl.complete && liveEl.naturalWidth > 0);
      if (ready) {
        const pal = extractFromSource(liveEl);
        if (pal) { cache.set(url, pal); return pal; }
      }
    }
    if (pending.has(url)) return null;
    pending.add(url);
    const finish = (el) => {
      pending.delete(url);
      const pal = el ? extractFromSource(el) : null;
      if (pal) { cache.set(url, pal); if (typeof onReady === 'function') onReady(pal); }
    };
    if (isVideo) {
      const tryVideo = () => {
        const v = document.getElementById('agy-live-bg-video');
        if (v && v.getAttribute('data-src') === url && v.readyState >= 2 && v.videoWidth > 0) {
          finish(v);
          return true;
        }
        return false;
      };
      if (!tryVideo()) {
        const v = document.getElementById('agy-live-bg-video');
        if (v) {
          const onFrame = () => { if (!tryVideo()) pending.delete(url); };
          v.addEventListener('loadeddata', onFrame, { once: true });
          setTimeout(() => { if (pending.has(url) && !tryVideo()) pending.delete(url); }, 1800);
        } else {
          pending.delete(url);
        }
      }
    } else {
      const img = new Image();
      if (!/^(?:data|blob|file):/i.test(url)) img.crossOrigin = 'anonymous';
      img.onload = () => finish(img);
      img.onerror = () => pending.delete(url);
      img.src = url;
    }
    return null;
  }

  function applyAutoTint(th, pal, isLight) {
    if (!pal) return th;
    if (isLight) {
      const [r, g, b] = pal.lightBase;
      const [ar, ag, ab] = pal.lightAcc;
      const acc = pal.lightAccHex;
      return {
        ...th,
        primary: acc,
        overlayRgb: `${r}, ${g}, ${b}`,
        sidebarBg: `rgba(${r}, ${g}, ${b}, 0.68)`,
        headerBg: `rgba(${r}, ${g}, ${b}, 0.68)`,
        frameBg: `rgba(${ar}, ${ag}, ${ab}, 0.28)`,
        borderColor: `rgba(${ar}, ${ag}, ${ab}, 0.22)`,
        glow: `rgba(${ar}, ${ag}, ${ab}, 0.14)`
      };
    }
    const [r, g, b] = pal.darkBase;
    const [sr, sg, sb] = pal.darkSurf;
    const [ar, ag, ab] = pal.darkAcc;
    const acc = pal.accHex;
    return {
      ...th,
      primary: acc,
      overlayRgb: `${r}, ${g}, ${b}`,
      glow: `rgba(${ar}, ${ag}, ${ab}, 0.20)`,
      bg: `rgba(${sr}, ${sg}, ${sb}, 0.88)`,
      frameBg: `rgba(${ar}, ${ag}, ${ab}, 0.42)`,
      borderColor: `rgba(${ar}, ${ag}, ${ab}, 0.34)`,
      sidebarBg: `rgba(${r}, ${g}, ${b}, 0.46)`,
      sidebarHoverBg: `rgba(${ar}, ${ag}, ${ab}, 0.14)`,
      headerBg: `rgba(${r}, ${g}, ${b}, 0.46)`,
      headerBorder: `rgba(${ar}, ${ag}, ${ab}, 0.20)`,
      aiCardBg: `rgba(${sr}, ${sg}, ${sb}, 0.72)`,
      aiCardBorder: `rgba(${ar}, ${ag}, ${ab}, 0.20)`,
      btnBg: `rgba(${sr}, ${sg}, ${sb}, 0.76)`,
      inputGlassBg: `rgba(${r}, ${g}, ${b}, 0.46)`,
      inputCardBg: `rgba(${sr}, ${sg}, ${sb}, 0.68)`,
      modalBg: `rgba(${r}, ${g}, ${b}, 0.94)`,
      modalHeaderBg: `rgba(${sr}, ${sg}, ${sb}, 0.94)`,
      cardBg: `rgba(${sr}, ${sg}, ${sb}, 0.82)`,
      cardSelectedBg: `rgba(${ar}, ${ag}, ${ab}, 0.18)`
    };
  }

  return { sampleMedia, applyAutoTint, getCached: (u) => cache.get(u) || null };
})();
