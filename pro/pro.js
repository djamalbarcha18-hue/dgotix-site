// dgotix.com/pro/: the language menu (see index.html for what the page is).
(function () {
  'use strict';
  var root = document.documentElement, sel = document.getElementById('lang');
  var TITLE = { ar: 'فعّل SmartBudget Pro', en: 'Get SmartBudget Pro', fr: 'Activez SmartBudget Pro', id: 'Aktifkan SmartBudget Pro', es: 'Activa SmartBudget Pro', tr: 'SmartBudget Pro’yu etkinleştirin', ms: 'Aktifkan SmartBudget Pro', ur: 'SmartBudget Pro فعال کریں' };
  function ok(l) { return Object.prototype.hasOwnProperty.call(TITLE, l); }
  function set(l) {
    root.lang = l; root.dir = l === 'ar' || l === 'ur' ? 'rtl' : 'ltr';
    sel.value = l; document.title = TITLE[l] + ' · DGOTIX';
    try { localStorage.setItem('dgotix-lang', l); } catch (e) {}
  }
  var saved = null; try { saved = localStorage.getItem('dgotix-lang'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  var nav = (navigator.language || 'en').slice(0, 2);
  set(ok(q) ? q : ok(saved) ? saved : ok(nav) ? nav : 'en');
  sel.addEventListener('change', function () { set(sel.value); });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
