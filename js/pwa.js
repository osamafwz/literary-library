/* سور الأزبكية — PWA: install prompt + service worker registration.
   The app icon is the site logo itself (manifest icons = assets/logo-*.png). */
(function (window, document) {
  'use strict';

  var deferredPrompt = null;

  function isInstalled() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function refreshInstallButtons() {
    var installed = isInstalled();
    document.documentElement.classList.toggle('pwa-installed', installed);
    var buttons = document.querySelectorAll('.pwa-install-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].hidden = installed;
    }
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
    refreshInstallButtons();
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    refreshInstallButtons();
  });

  function closeGuide() {
    var guide = document.querySelector('.pwa-install-guide');
    if (guide) guide.remove();
  }

  function showGuide() {
    closeGuide();
    var ua = window.navigator.userAgent || '';
    var isIOS = /iphone|ipad|ipod/i.test(ua) ||
      (/macintosh/i.test(ua) && 'ontouchend' in document);
    var steps = isIOS
      ? 'اضغط زر المشاركة في المتصفح، ثم اختر «إضافة إلى الشاشة الرئيسية».'
      : 'افتح قائمة المتصفح (⋮)، ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';

    var guide = document.createElement('div');
    guide.className = 'pwa-install-guide';
    guide.setAttribute('role', 'dialog');
    guide.setAttribute('aria-label', 'حمّل التطبيق');
    guide.innerHTML =
      '<img class="pwa-install-guide__icon" src="assets/logo-192.png" alt="" width="56" height="56">' +
      '<div class="pwa-install-guide__text"><strong>حمّل التطبيق</strong><p>' + steps + '</p></div>' +
      '<button type="button" class="pwa-install-guide__close" aria-label="إغلاق">×</button>';
    guide.querySelector('.pwa-install-guide__close').addEventListener('click', closeGuide);
    document.body.appendChild(guide);
    window.setTimeout(closeGuide, 12000);
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.pwa-install-btn') : null;
    if (!button) return;
    if (deferredPrompt) {
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      promptEvent.prompt();
      if (promptEvent.userChoice && promptEvent.userChoice.then) {
        promptEvent.userChoice.then(function () { refreshInstallButtons(); });
      }
    } else {
      showGuide();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', refreshInstallButtons);
  } else {
    refreshInstallButtons();
  }
  /* Header is re-rendered on route changes; keep the button state in sync. */
  window.addEventListener('hashchange', function () {
    window.setTimeout(refreshInstallButtons, 0);
  });

  if ('serviceWorker' in window.navigator &&
      (window.location.protocol === 'https:' ||
       window.location.hostname === 'localhost' ||
       window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      window.navigator.serviceWorker.register('sw.js').catch(function () { /* site works without it */ });
    });
  }
})(window, document);
