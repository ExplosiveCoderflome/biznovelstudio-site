(() => {
  const root = document.documentElement;
  const languageToggle = document.querySelector('.language-toggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.desktop-nav');
  const year = document.querySelector('#year');
  root.classList.add('js');

  function setLanguage(language) {
    const isEnglish = language === 'en';
    root.lang = isEnglish ? 'en' : 'zh-CN';
    document.title = isEnglish
      ? 'Biz Novel Studio · Long-form fiction, carried to the end'
      : 'Biz Novel Studio · 把一句灵感推进成一整本书';
    document.querySelectorAll('[data-zh]').forEach((node) => { node.hidden = isEnglish; });
    document.querySelectorAll('[data-en]').forEach((node) => { node.hidden = !isEnglish; });
    if (languageToggle) {
      languageToggle.textContent = isEnglish ? '中' : 'EN';
      languageToggle.setAttribute('aria-label', isEnglish ? '切换到中文' : 'Switch to English');
    }
    try { localStorage.setItem('biznovelstudio-language', language); } catch (_) { /* private browsing */ }
  }

  const savedLanguage = (() => {
    try { return localStorage.getItem('biznovelstudio-language'); } catch (_) { return null; }
  })();
  setLanguage(savedLanguage === 'en' ? 'en' : 'zh');

  languageToggle?.addEventListener('click', () => {
    setLanguage(root.lang === 'en' ? 'zh' : 'en');
  });

  menuToggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('is-open') ?? false;
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  if (year) year.textContent = String(new Date().getFullYear());
})();
