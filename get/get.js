// dgotix.com/get/: where SmartBudget's QR codes and shared links lead.
// No prices and no payment here. Android goes to Google Play once the app is
// public there (PLAY_LIVE); everyone else gets the web app.
(function () {
  'use strict';
  var PLAY_LIVE = false;
  var PLAY = 'https://play.google.com/store/apps/details?id=com.dgotix.smartbudget';
  var root = document.documentElement, sel = document.getElementById('lang');
  var TITLE = { ar: 'حمّل SmartBudget', en: 'Get SmartBudget', fr: 'Obtenir SmartBudget', id: 'Dapatkan SmartBudget', es: 'Consigue SmartBudget', tr: 'SmartBudget’ı edin', ms: 'Dapatkan SmartBudget', ur: 'SmartBudget حاصل کریں' };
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

  var android = /Android/i.test(navigator.userAgent);
  var play = document.getElementById('play'), web = document.getElementById('web');
  if (PLAY_LIVE) {
    play.hidden = false;
    document.getElementById('play-soon').hidden = true;
    if (android) { web.hidden = true; location.replace(PLAY); }
  }
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
