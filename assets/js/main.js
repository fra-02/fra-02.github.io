/* Language, theme and navigation. The page remains readable without JavaScript. */
(() => {
  'use strict';
  const root = document.documentElement;
  const get = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const set = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } };
  const translations = Array.from(document.querySelectorAll('[data-en]'), node => ({node, it: node.textContent, en: node.dataset.en}));
  const labels = Array.from(document.querySelectorAll('[data-en-label]'), node => {
    const attr = node.tagName === 'IMG' ? 'alt' : 'aria-label';
    return {node, attr, it: node.getAttribute(attr), en: node.dataset.enLabel};
  });
  const descriptions = {
    it: 'Francesco Corcione, Junior Software Engineer laureato magistrale in Informatica. Sviluppo web e mobile, software quality, testing, AI e automazione.',
    en: 'Francesco Corcione, Junior Software Engineer with an M.Sc. in Computer Science. Web and mobile development, software quality, testing, AI and automation.'
  };
  const themeToggle = document.getElementById('theme-toggle');
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let lang = 'it';
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  function updateThemeLabel() {
    const isDark = root.dataset.theme === 'dark';
    const label = lang === 'en' ? (isDark ? 'Switch to light theme' : 'Switch to dark theme') : (isDark ? 'Attiva tema chiaro' : 'Attiva tema scuro');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
    themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀' : '☾';
  }
  function applyTheme(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#17181a' : '#f8f7f5';
    updateThemeLabel();
  }
  function applyLanguage(value) {
    lang = value === 'en' ? 'en' : 'it';
    root.lang = lang;
    translations.forEach(({node, it, en}) => { node.textContent = lang === 'en' ? en : it; });
    labels.forEach(({node, attr, it, en}) => node.setAttribute(attr, lang === 'en' ? en : it));
    languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === lang)));
    document.querySelector('meta[name="description"]').content = descriptions[lang];
    updateThemeLabel();
  }
  const savedTheme = get('theme');
  applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : media.matches ? 'dark' : 'light');
  applyLanguage(get('lang') || 'it');
  languageButtons.forEach(button => button.addEventListener('click', () => { applyLanguage(button.dataset.language); set('lang', lang); }));
  themeToggle.addEventListener('click', () => { const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(theme); set('theme', theme); });
  if (media.addEventListener) media.addEventListener('change', event => { if (!get('theme')) applyTheme(event.matches ? 'dark' : 'light'); });
  const nav = [...document.querySelectorAll('.navigation a')];
  function updateCurrent() {
    const offset = document.querySelector('.site-header').offsetHeight + 40;
    let active = '';
    for (const link of nav) {
      const section = document.querySelector(link.hash);
      if (section && section.getBoundingClientRect().top <= offset) active = link.hash;
    }
    nav.forEach(link => { if (link.hash === active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
  }
  let pending = false;
  window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; updateCurrent(); }); } }, {passive: true});
  window.addEventListener('resize', updateCurrent);
  updateCurrent();
})();
