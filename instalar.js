// Nossa Festa: "instalar no celular" (site como app).
// Guarda o pedido de instalação do navegador para o app mostrar o botão.
(function () {
  window.__nfPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.__nfPrompt = e;
  });
  window.addEventListener('appinstalled', function () { window.__nfPrompt = null; });
  window.nfCanInstall = function () { return !!window.__nfPrompt; };
  window.nfIsStandalone = function () {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  };
  window.nfPlatform = function () {
    var ua = navigator.userAgent || '';
    if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/android/i.test(ua)) return 'android';
    return 'desktop';
  };
  window.nfInstall = function () {
    var p = window.__nfPrompt;
    if (!p) return Promise.resolve('unavailable');
    p.prompt();
    return p.userChoice.then(function (r) { window.__nfPrompt = null; return r.outcome; });
  };
})();
