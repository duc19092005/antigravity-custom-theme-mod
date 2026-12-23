// Native Light/Dark mode detection & automatic Light Mode palette derivation.
window.__AGY_CORE_LIGHT__ = {
  isHostLightMode() {
    const cs = document.documentElement?.style?.colorScheme;
    if (cs === 'light') return true;
    if (cs === 'dark') return false;
    const b = document.body;
    return Boolean(b && !b.classList.contains('dark') && !b.classList.contains('dark-theme'));
  },
  adaptLightTheme(th, isHostLight) {
    if (!isHostLight || th.isLight) return th;
    const accent = th.primary ? `color-mix(in srgb, ${th.primary} 72%, #1e1b4b)` : '#4f46e5';
    return {
      ...th,
      isLight: true,
      primary: accent,
      overlayRgb: '240, 243, 250',
      bg: 'rgba(255, 255, 255, 0.86)',
      frameBg: `color-mix(in srgb, ${accent} 32%, rgba(15, 23, 42, 0.14))`,
      textColor: '#1e2436',
      borderColor: 'rgba(30, 36, 54, 0.14)',
      innerBorder: '1px solid rgba(30, 36, 54, 0.09)',
      sidebarBg: 'rgba(246, 248, 252, 0.62)',
      sidebarHoverBg: 'rgba(30, 36, 54, 0.07)',
      headerBg: 'rgba(246, 248, 252, 0.62)',
      headerBorder: 'rgba(30, 36, 54, 0.10)',
      aiCardBg: 'rgba(255, 255, 255, 0.82)',
      aiCardBorder: 'rgba(30, 36, 54, 0.11)',
      btnBg: 'rgba(241, 245, 249, 0.84)',
      inputGlassBg: 'rgba(255, 255, 255, 0.68)',
      inputCardBg: 'rgba(255, 255, 255, 0.88)',
      modalBg: 'rgba(248, 250, 252, 0.96)',
      modalHeaderBg: 'rgba(241, 245, 249, 0.96)',
      cardBg: 'rgba(255, 255, 255, 0.88)',
      cardSelectedBg: 'rgba(226, 232, 240, 0.90)',
      pureBg: 'linear-gradient(160deg, #f8fafc 0%, #eef2f7 100%)',
      uiTextColor: '#1e2436',
      uiMutedColor: '#475569'
    };
  }
};
