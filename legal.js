// Privacy / Terms: show one language at a time (BM or EN), switchable.
// Without JavaScript both sections stay visible, so the full text is always reachable.
(function () {
  var root = document.documentElement;
  var titles = { ms: root.dataset.titleMs, en: root.dataset.titleEn };
  // Anchors that belong to one language, e.g. the account-deletion links given to Google Play.
  var anchorLang = { ms: 'ms', en: 'en', 'padam-akaun': 'ms', 'delete-account': 'en' };

  function setLang(lang, save) {
    root.lang = lang;
    root.dataset.lang = lang;
    if (titles[lang]) document.title = titles[lang];
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
    });
    document.querySelectorAll('[data-ms][data-en]').forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    if (save) {
      try { localStorage.setItem('famly-lang', lang); } catch (e) { /* storage unavailable */ }
    }
  }

  var hash = location.hash.slice(1);
  var saved = null;
  try { saved = localStorage.getItem('famly-lang'); } catch (e) { /* storage unavailable */ }
  setLang(anchorLang[hash] || (saved === 'en' ? 'en' : 'ms'), false);
  root.classList.add('js');

  // A deep link such as #delete-account must scroll once its section is visible.
  if (hash && hash !== 'ms' && hash !== 'en') {
    var target = document.getElementById(hash);
    if (target) target.scrollIntoView();
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.dataset.setLang, true);
      if (location.hash) history.replaceState(null, '', location.pathname);
      window.scrollTo(0, 0);
    });
  });
})();
