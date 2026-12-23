// Apple Liquid Glass CSS generator (navigation & controls only, never on content scrollers).
window.__AGY_CORE_LIQUID_GLASS__ = function buildLiquidGlassCss({ isLight, overlayRgb, effectiveBlurPx }) {
  const lgTint = isLight ? `rgba(${overlayRgb}, 0.46)` : `rgba(${overlayRgb}, 0.38)`;
  const lgCtrlBg = isLight ? 'rgba(255, 255, 255, 0.52)' : `rgba(${overlayRgb}, 0.52)`;
  const lgBorder = isLight ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 255, 255, 0.18)';
  const lgSpec = isLight
    ? 'inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.12)'
    : 'inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(255, 255, 255, 0.05), 0 10px 28px rgba(0, 0, 0, 0.38)';
  const lgHoverBg = isLight ? 'rgba(255, 255, 255, 0.45)' : 'rgba(255, 255, 255, 0.10)';
  const lgActiveBg = isLight ? 'rgba(255, 255, 255, 0.58)' : 'rgba(255, 255, 255, 0.14)';
  const bfVal = effectiveBlurPx > 0 ? 'saturate(175%) blur(var(--agy-lg-blur))' : 'none';
  return `
    :root { --agy-lg-blur: ${effectiveBlurPx}px; --agy-lg-tint: ${lgTint}; --agy-lg-ctrl: ${lgCtrlBg}; --agy-lg-border: ${lgBorder}; }
    .agy-shell::before {
      background-color: ${lgTint} !important;
      background-image: none !important;
      backdrop-filter: ${bfVal} !important;
      -webkit-backdrop-filter: ${bfVal} !important;
      box-shadow: inset -1px 0 0 ${lgBorder}, inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
    }
    .agy-shell [data-testid="title-menu-bar"],
    .agy-shell [data-main-content-header] {
      background: transparent !important;
      border-bottom: 1px solid ${lgBorder} !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
    }
    .agy-shell [data-testid="new-conversation-button"],
    .agy-shell [data-testid="project-selector-trigger"],
    .agy-shell [aria-label="Select Environment"],
    .agy-shell [data-testid="branch-pill-trigger"] {
      background: ${lgCtrlBg} !important;
      border: 1px solid ${lgBorder} !important;
      backdrop-filter: ${bfVal} !important;
      -webkit-backdrop-filter: ${bfVal} !important;
      box-shadow: ${lgSpec} !important;
    }
    .agy-shell [data-testid="project-header"]:hover,
    .agy-shell [data-testid="conversation-row-sidebar"]:hover,
    #agy-custom-theme-sidebar-btn:hover,
    .agy-shell .bg-sidebar a:hover,
    .agy-shell .bg-sidebar button:hover {
      background: ${lgHoverBg} !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
    }
    .agy-shell [data-testid="conversation-row-sidebar"].bg-sidebar-secondary,
    .agy-shell [data-testid="conversation-row-sidebar"][aria-current="page"],
    .agy-shell [data-testid="conversation-row-sidebar"][data-active="true"],
    .agy-shell [data-testid="conversation-row-sidebar"].bg-accent,
    .agy-shell [data-testid="conversation-row-sidebar"].bg-muted,
    .agy-shell [data-testid="conversation-row-sidebar"].bg-sidebar-accent {
      background: ${lgActiveBg} !important;
      border: 1px solid ${lgBorder} !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 4px 14px rgba(0, 0, 0, 0.24) !important;
    }
    .agy-shell [data-testid="chat-input-box"],
    .agy-shell form > div.rounded-xl,
    .agy-shell .composer-container {
      background: ${lgCtrlBg} !important;
      border: 1px solid ${lgBorder} !important;
      backdrop-filter: ${bfVal} !important;
      -webkit-backdrop-filter: ${bfVal} !important;
      box-shadow: ${lgSpec} !important;
    }
    .agy-shell .surface-opaque,
    .agy-shell [data-testid="title-menu-bar"] .border-menu-border,
    [role="menu"],
    [role="listbox"],
    .agy-shell [role="menu"],
    .agy-shell [role="listbox"] {
      background: ${isLight ? 'rgba(255, 255, 255, 0.62)' : `rgba(${overlayRgb}, 0.64)`} !important;
      background-color: ${isLight ? 'rgba(255, 255, 255, 0.62)' : `rgba(${overlayRgb}, 0.64)`} !important;
      border: 1px solid ${lgBorder} !important;
      border-radius: 12px !important;
      backdrop-filter: ${bfVal} !important;
      -webkit-backdrop-filter: ${bfVal} !important;
      box-shadow: ${lgSpec} !important;
    }
    .agy-shell [data-testid="title-menu-bar-option"]:hover,
    [role="menuitem"]:hover {
      background: ${lgActiveBg} !important;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
    }
  `;
};
