// Scoped stylesheet for Custom Theme Studio (strictly under #agy-custom-theme-modal-dialog).
window.__AGY_STUDIO_STYLES__ = function ensureStudioStyles() {
  let el = document.getElementById('agy-studio-ui-style');
  if (!el) {
    el = document.createElement('style');
    el.id = 'agy-studio-ui-style';
    (document.head || document.documentElement).appendChild(el);
  }
  const S = '#agy-custom-theme-modal-dialog';
  el.textContent = `
    #agy-custom-theme-modal-backdrop{position:fixed;inset:0;z-index:99985;display:flex;align-items:stretch;justify-content:flex-end;padding:34px 12px 12px;background:transparent;box-sizing:border-box;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .22s ease,visibility .22s ease}
    #agy-custom-theme-modal-backdrop.open{opacity:1;visibility:visible;pointer-events:auto}
    #agy-custom-theme-modal-backdrop.agy-lg-bd{background:transparent}
    ${S},${S} *{box-sizing:border-box}
    ${S}{background:var(--agy-tint-bg,#0b0d13);border:1px solid color-mix(in srgb,var(--agy-accent,#a78bfa) 28%,rgba(255,255,255,.12));border-radius:16px;width:440px;max-width:calc(100vw - 24px);height:calc(100vh - 46px);display:flex;flex-direction:column;overflow:hidden;box-shadow:-12px 0 48px rgba(0,0,0,.62),0 18px 48px rgba(0,0,0,.55);font-family:system-ui,-apple-system,sans-serif;color:#f4f4f5;transform:translate3d(28px,0,0) scale(.985);opacity:0;will-change:transform,opacity;transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .22s ease,background-color .28s ease,border-color .28s ease}
    #agy-custom-theme-modal-backdrop.open ${S}{transform:translate3d(0,0,0) scale(1);opacity:1}
    #agy-custom-theme-modal-header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:var(--agy-tint-surface,#10131c);border-bottom:1px solid rgba(255,255,255,.08);gap:10px;flex-shrink:0;transition:background-color .28s ease}
    ${S} .agy-tabs{position:relative;display:flex;gap:2px;padding:6px 10px;background:color-mix(in srgb,var(--agy-tint-bg,#0d1017) 88%,#000);border-bottom:1px solid rgba(255,255,255,.07);overflow:hidden;flex-shrink:0;transition:background-color .28s ease}
    ${S} .agy-tab{position:relative;z-index:2;flex:1;min-width:0;text-align:center;padding:5px 6px;border-radius:9999px;border:1px solid transparent;background:transparent;color:#9ca3af;font-size:11.5px;font-weight:500;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .2s ease}
    ${S} .agy-tab:hover{color:#f4f4f5}
    ${S} .agy-tab.on{color:#fff}
    ${S} .agy-seg{position:relative;display:inline-flex;border-radius:9999px;padding:3px;gap:2px;border:1px solid rgba(255,255,255,.12);background:#0b0d13;user-select:none;touch-action:none}
    ${S} .agy-seg button{position:relative;z-index:2;padding:5px 12px;font-size:12px;font-weight:500;border:none;border-radius:9999px;background:transparent;color:#9ca3af;cursor:pointer;transition:color .2s ease}
    ${S} .agy-seg button.on{color:#fff;font-weight:600}
    ${S} .agy-lang button{padding:4px 10px;font-size:11.5px;font-weight:600}
    ${S} .agy-thumb{position:absolute;top:3px;bottom:3px;left:0;z-index:1;border-radius:9999px;pointer-events:none;background:#22283a;border:1px solid rgba(255,255,255,.18);will-change:transform,width;transition:transform .24s cubic-bezier(.22,1.12,.36,1),width .24s cubic-bezier(.22,1.12,.36,1),box-shadow .18s ease}
    ${S} .agy-tabs .agy-thumb{top:6px;bottom:6px}
    ${S} .agy-thumb.drag{transition:none;box-shadow:inset 0 1px 2px rgba(255,255,255,.8),0 6px 18px rgba(0,0,0,.4)}
    ${S}.agy-lg .agy-thumb{background:rgba(255,255,255,.20) !important;border:1px solid rgba(255,255,255,.42) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.72),inset 0 -2px 4px rgba(0,0,0,.25),0 4px 14px rgba(0,0,0,.28) !important}
    ${S}.agy-lg .agy-thumb.drag{background:rgba(255,255,255,.28) !important;border-color:rgba(255,255,255,.65) !important;box-shadow:inset 0 1px 2px rgba(255,255,255,.88),inset 0 -2px 5px rgba(0,0,0,.28),0 8px 22px rgba(0,0,0,.38) !important}
    @keyframes agyTabIn{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}
    ${S} .agy-scroll.anim{animation:agyTabIn .16s ease-out}
    ${S} .agy-close{background:#161a25;border:1px solid rgba(255,255,255,.10);color:#d4d4d8;cursor:pointer;width:30px;height:30px;border-radius:8px;font-size:14px}
    ${S} .agy-close:hover{background:#23293a;color:#fff}
    ${S} .agy-scroll{padding:14px 14px 26px;overflow-y:auto;overflow-x:hidden;width:100%;height:100%;min-width:0;display:flex;flex-direction:column;gap:12px}
    ${S} .agy-card{background:var(--agy-tint-surface,#11141d);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:13px 14px;width:100%;min-width:0;display:flex;flex-direction:column;gap:11px;transition:background-color .28s ease,border-color .28s ease}
    ${S} .agy-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;min-width:0}
    ${S} .agy-title{font-size:13.5px;font-weight:600;color:#f4f4f5;display:inline-flex;align-items:center;gap:6px}
    ${S} .agy-sub{font-size:11.5px;color:#8b92a5;margin-top:2px}
    ${S} .agy-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,.06);flex-wrap:wrap;min-width:0}
    ${S} .agy-row-l{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:#e4e4e7;font-weight:500}
    ${S} .agy-row-c{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap}
    ${S} .agy-btn{padding:6px 11px;border-radius:8px;background:color-mix(in srgb,var(--agy-tint-surface,#191e2c) 82%,#fff 10%);border:1px solid rgba(255,255,255,.12);color:#e4e4e7;font-size:12px;font-weight:500;cursor:pointer;white-space:nowrap}
    ${S} .agy-btn:hover{background:color-mix(in srgb,var(--agy-tint-surface,#232a3d) 72%,#fff 18%);border-color:rgba(255,255,255,.22)}
    ${S} .agy-btn.pri{background:var(--agy-accent,#a78bfa);border-color:var(--agy-accent,#a78bfa);color:#090b10;font-weight:600}
    ${S} .agy-btn.pri:hover{filter:brightness(1.08)}
    ${S} .agy-swatches{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:9999px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.10);font-size:11px;color:#cbd5e1}
    ${S} .agy-dot{width:11px;height:11px;border-radius:9999px;border:1px solid rgba(255,255,255,.35);display:inline-block;flex-shrink:0}
    ${S} .agy-btn.dng{background:#221317;border-color:rgba(239,68,68,.35);color:#fca5a5}
    ${S} .agy-btn.dng:hover{background:#331920;border-color:rgba(239,68,68,.6)}
    ${S} .agy-help{position:relative;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:9999px;border:1px solid rgba(255,255,255,.20);background:#171b26;color:#9ca3af;font-size:10.5px;font-weight:700;cursor:help;flex-shrink:0;user-select:none}
    ${S} .agy-help:hover,${S} .agy-help:focus{border-color:#a78bfa;color:#fff;background:#23293a;outline:none}
    ${S} .agy-help::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);width:max-content;max-width:230px;padding:7px 10px;border-radius:8px;background:#1a1f2e;border:1px solid rgba(255,255,255,.16);color:#e4e4e7;font-size:11.5px;font-weight:400;line-height:1.4;white-space:normal;text-align:left;box-shadow:0 10px 28px rgba(0,0,0,.72);opacity:0;pointer-events:none;z-index:100;transition:opacity .12s ease}
    ${S} .agy-help.r::after{left:0;transform:none}
    ${S} .agy-help.l::after{left:auto;right:0;transform:none}
    ${S} .agy-help:hover::after,${S} .agy-help:focus::after{opacity:1}
    ${S} .agy-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;min-width:0}
    ${S} .agy-item{border-radius:10px;border:1px solid rgba(255,255,255,.10);background:color-mix(in srgb,var(--agy-tint-surface,#151925) 90%,#fff 4%);overflow:hidden;cursor:pointer;min-width:0;transition:border-color .2s ease,transform .15s ease}
    ${S} .agy-item:hover{border-color:rgba(255,255,255,.28)}
    ${S} .agy-item.on{border:1.5px solid var(--agy-accent,#a78bfa);background:color-mix(in srgb,var(--agy-accent,#a78bfa) 14%,var(--agy-tint-surface,#1a1f30))}
    ${S} .agy-rng{width:110px;cursor:pointer;accent-color:var(--agy-accent,#a78bfa);height:4px}
    ${S} .agy-val{min-width:38px;text-align:right;font-size:12px;color:#cbd5e1;font-variant-numeric:tabular-nums}
    ${S} .agy-chk{--kx:0px;appearance:none;-webkit-appearance:none;position:relative;width:40px;height:22px;border-radius:9999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);cursor:pointer;outline:none;flex-shrink:0;touch-action:none;transition:background-color .22s ease,border-color .22s ease;box-shadow:inset 0 2px 4px rgba(0,0,0,.32)}
    ${S} .agy-chk::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:9999px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.42),inset 0 1px 1px #fff;will-change:transform,width;transform:translate3d(var(--kx),0,0);transition:transform .24s cubic-bezier(.22,1.15,.36,1),width .14s ease}
    ${S} .agy-chk:active::after{width:20px}
    ${S} .agy-chk:checked{--kx:18px;background:var(--agy-accent,#a78bfa);border-color:rgba(255,255,255,.45)}
    ${S} .agy-chk:checked:active{--kx:14px}
    ${S} .agy-chk.dragging::after{width:20px;transition:width .12s ease}
    ${S} .agy-chk.drag-on{background:var(--agy-accent,var(--primary,#a78bfa)) !important;border-color:rgba(255,255,255,.45) !important}
    ${S} .agy-chk.drag-off{background:rgba(255,255,255,.14) !important;border-color:rgba(255,255,255,.18) !important}
    ${S}.agy-lg .agy-chk:checked,${S}.agy-lg .agy-chk.drag-on{background:color-mix(in srgb,var(--agy-accent,var(--primary,#a78bfa)) 78%,transparent) !important;border-color:rgba(255,255,255,.45) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.45) !important}
    ${S} .agy-ta{width:100%;background:#0b0d13;color:#f4f4f5;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:9px 11px;font-size:12.5px;resize:vertical;line-height:1.5}
    ${S} .agy-ta:focus{outline:none;border-color:#a78bfa}
    ${S} .agy-msg{font-size:12px;color:#93c5fd}
    ${S} .agy-del{position:absolute;top:8px;right:8px;z-index:4;width:24px;height:24px;border-radius:9999px;border:1px solid rgba(255,255,255,.18);background:rgba(11,13,19,.85);color:#fca5a5;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
    ${S} .agy-del:hover{background:#dc2626;border-color:#f87171;color:#fff}
    ${S}.agy-lg{background:var(--agy-lg-tint,rgba(6,8,14,.24)) !important;border:1px solid rgba(255,255,255,.22) !important;backdrop-filter:saturate(180%) blur(var(--agy-lg-blur,12px)) !important;-webkit-backdrop-filter:saturate(180%) blur(var(--agy-lg-blur,12px)) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.32),inset 0 -2px 6px rgba(0,0,0,.22),0 24px 64px rgba(0,0,0,.62) !important}
    ${S}.agy-lg #agy-custom-theme-modal-header,${S}.agy-lg .agy-tabs{background:transparent !important;border-bottom-color:rgba(255,255,255,.14) !important}
    ${S}.agy-lg .agy-card{background:var(--agy-lg-ctrl,rgba(18,22,34,.30)) !important;border-color:rgba(255,255,255,.16) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.20),inset 0 -1px 3px rgba(0,0,0,.20) !important}
    ${S}.agy-lg .agy-seg{background:rgba(0,0,0,.28) !important;border:1px solid rgba(255,255,255,.14) !important;box-shadow:inset 0 2px 5px rgba(0,0,0,.38) !important}
    ${S}.agy-lg .agy-seg button:hover:not(.on),${S}.agy-lg .agy-tab:hover:not(.on){color:#fff}
    ${S}.agy-lg .agy-btn,${S}.agy-lg .agy-close{border-radius:9999px;background:rgba(255,255,255,.12) !important;color:#fff !important;border:1px solid rgba(255,255,255,.26) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.52),inset 0 -2px 4px rgba(0,0,0,.22),0 4px 14px rgba(0,0,0,.24) !important;transition:all .2s cubic-bezier(.16,1,.3,1)}
    ${S}.agy-lg .agy-btn.pri{background:color-mix(in srgb,var(--agy-accent,#a78bfa) 34%,transparent) !important;border-color:color-mix(in srgb,var(--agy-accent,#a78bfa) 62%,#fff 28%) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.65),inset 0 -2px 4px rgba(0,0,0,.28),0 4px 16px rgba(0,0,0,.26) !important}
    ${S}.agy-lg .agy-btn.dng{background:rgba(239,68,68,.22) !important;border-color:rgba(252,165,165,.42) !important}
    ${S}.agy-lg .agy-btn:hover,${S}.agy-lg .agy-close:hover{background:rgba(255,255,255,.22) !important;border-color:rgba(255,255,255,.46) !important;transform:scale(1.02)}
    ${S}.agy-lg .agy-btn:active,${S}.agy-lg .agy-seg button:active{transform:scale(.96)}
    ${S}.agy-lg .agy-item{background:rgba(255,255,255,.07) !important;border:1px solid rgba(255,255,255,.16) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.16);transition:all .2s cubic-bezier(.16,1,.3,1)}
    ${S}.agy-lg .agy-item:hover{background:rgba(255,255,255,.12) !important;border-color:rgba(255,255,255,.32) !important}
    ${S}.agy-lg .agy-item.on{background:rgba(255,255,255,.16) !important;border:1.5px solid rgba(255,255,255,.52) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.62),inset 0 -2px 5px rgba(0,0,0,.28),0 8px 24px rgba(0,0,0,.36) !important}
    ${S}.agy-lg .agy-ta{background:rgba(0,0,0,.24) !important;border-color:rgba(255,255,255,.18) !important;box-shadow:inset 0 2px 5px rgba(0,0,0,.30)}
    ${S} .agy-lg-prev{position:relative;height:78px;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;padding:12px;background:#0c1020;width:100%}
    ${S} .agy-lg-prev-pill{position:relative;z-index:2;width:100%;max-width:420px;padding:10px 18px;border-radius:9999px;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12.5px}
    ${S}.agy-light{background:var(--background,#f8fafc) !important;color:var(--foreground,#1e2436);border-color:var(--border,rgba(15,23,42,.14)) !important}
    ${S}.agy-light.agy-lg{background:rgba(248,250,252,.66) !important;border-color:rgba(255,255,255,.82) !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.9),0 24px 64px rgba(15,23,42,.18) !important}
    ${S}.agy-light #agy-custom-theme-modal-header,${S}.agy-light .agy-tabs{background:rgba(241,245,249,.72) !important;border-bottom-color:rgba(15,23,42,.10) !important}
    ${S}.agy-light .agy-card{background:rgba(255,255,255,.78) !important;border-color:rgba(15,23,42,.10) !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important}
    ${S}.agy-light .agy-title,${S}.agy-light .agy-row-l,${S}.agy-light .agy-tab.on,${S}.agy-light .agy-seg button.on{color:var(--foreground,#1e2436) !important}
    ${S}.agy-light .agy-sub,${S}.agy-light .agy-tab,${S}.agy-light .agy-seg button,${S}.agy-light .agy-val{color:var(--muted-foreground,#475569)}
    ${S}.agy-light .agy-tab:hover,${S}.agy-light .agy-seg button:hover{color:var(--foreground,#0f172a) !important}
    ${S}.agy-light .agy-row{border-top-color:rgba(15,23,42,.08)}
    ${S}.agy-light .agy-seg{background:rgba(15,23,42,.07) !important;border-color:rgba(15,23,42,.12) !important;box-shadow:inset 0 1px 3px rgba(15,23,42,.12) !important}
    ${S}.agy-light .agy-thumb{background:rgba(255,255,255,.92) !important;border-color:rgba(15,23,42,.12) !important;box-shadow:inset 0 1px 1px #fff,0 2px 8px rgba(15,23,42,.12) !important}
    ${S}.agy-light .agy-btn,${S}.agy-light .agy-close,${S}.agy-light .agy-item,${S}.agy-light .agy-ta{background:rgba(255,255,255,.86) !important;color:var(--foreground,#1e2436) !important;border-color:rgba(15,23,42,.14) !important;box-shadow:inset 0 1px 0 #fff,0 2px 6px rgba(15,23,42,.06) !important}
    ${S}.agy-light .agy-btn:hover,${S}.agy-light .agy-close:hover,${S}.agy-light .agy-item:hover{background:#fff !important;color:var(--foreground,#0f172a) !important;border-color:rgba(15,23,42,.26) !important}
    ${S}.agy-light .agy-item.on{background:#fff !important;border:1.5px solid var(--agy-accent,var(--primary,#0f172a)) !important;box-shadow:0 4px 14px rgba(15,23,42,.10) !important}
    ${S}.agy-light .agy-item.on svg{color:var(--agy-accent,var(--primary,#0f172a)) !important}
    ${S}.agy-light .agy-btn.pri{background:var(--agy-accent,var(--primary,#1e2436)) !important;color:#fff !important;border-color:transparent !important}
    ${S}.agy-light .agy-btn.pri:hover{filter:brightness(1.06);color:#fff !important}
    ${S}.agy-light .agy-btn.dng{background:#fef2f2 !important;color:#dc2626 !important;border-color:rgba(220,38,38,.30) !important}
    ${S}.agy-light .agy-chk{background:rgba(15,23,42,.16);border-color:rgba(15,23,42,.16)}
    ${S}.agy-light .agy-chk:checked,${S}.agy-light .agy-chk.drag-on{background:var(--agy-accent,var(--primary,#0f172a)) !important;border-color:transparent !important;box-shadow:inset 0 1px 1px rgba(255,255,255,.35) !important}
    ${S}.agy-light .agy-help{background:rgba(15,23,42,.08);color:#334155;border-color:rgba(15,23,42,.16)}
    ${S}.agy-light .agy-help:hover{background:var(--agy-accent,var(--primary,#1e2436));color:#fff;border-color:transparent}
    ${S}.agy-light .agy-help::after{background:#1e2436;color:#f8fafc;border-color:rgba(255,255,255,.14)}
    ${S}.agy-light #agy-custom-theme-badge{color:var(--agy-accent,var(--primary,#0f172a)) !important;background:color-mix(in srgb,var(--agy-accent,var(--primary,#0f172a)) 12%,transparent) !important;border-color:color-mix(in srgb,var(--agy-accent,var(--primary,#0f172a)) 30%,transparent) !important}
  `;
};
