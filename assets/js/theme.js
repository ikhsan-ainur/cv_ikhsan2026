(() => {
  const key = 'cv-theme';
  let theme = 'light';
  try {
    theme = localStorage.getItem(key) === 'dark' ? 'dark' : 'light';
  } catch (_) {
    // The theme still works when browser storage is unavailable.
  }
  document.documentElement.dataset.theme = theme;

  const updateButtons = () => {
    const indonesian = document.documentElement.lang === 'id';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const dark = theme === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark
        ? (indonesian ? 'Aktifkan mode terang' : 'Switch to light mode')
        : (indonesian ? 'Aktifkan mode gelap' : 'Switch to dark mode'));
      button.title = dark
        ? (indonesian ? 'Mode terang' : 'Light mode')
        : (indonesian ? 'Mode gelap' : 'Dark mode');
    });
  };

  const bindButtons = () => {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        theme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme;
        try { localStorage.setItem(key, theme); } catch (_) { /* Storage is optional. */ }
        updateButtons();
      });
    });
    updateButtons();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindButtons, { once: true });
  } else {
    bindButtons();
  }
  document.addEventListener('languagechange', updateButtons);
})();
