(function () {
  const root = document.documentElement;
  const storageKey = 'hongtaozhouji_lang';
  let language = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'zh' || saved === 'en') language = saved;
  } catch {
    // The switch also works when browser storage is unavailable.
  }

  function applyLanguage() {
    root.dataset.lang = language;
    root.lang = language === 'zh' ? 'zh-CN' : 'en';
  }

  applyLanguage();
  document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('langToggle');
    if (!toggle) return;

    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      language = language === 'zh' ? 'en' : 'zh';
      applyLanguage();
      try {
        localStorage.setItem(storageKey, language);
      } catch {
        // The current page keeps its selected language.
      }
    });
  });
})();
