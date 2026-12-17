(function () {
  if (window.__contactIntro) return;
  window.__contactIntro = true;

  var DURATION = 2000; // how long the intro shows, in milliseconds (2000 = 2 seconds)
  var FADE = 400;
  var ANIM = '/assets/IAXgxadHaevdS61ca2NT9Rcuf8c.json';
  var LIB = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';

  var active = false, loading = false, waiting = [];

  function isContact(p) { return /^\/contact(\/(index\.html)?)?$/.test(p); }

  function loadLib(cb) {
    if (window.lottie) { cb(); return; }
    waiting.push(cb);
    if (loading) return;
    loading = true;
    var s = document.createElement('script');
    s.src = LIB;
    s.async = true;
    s.onload = function () { var q = waiting; waiting = []; q.forEach(function (f) { f(); }); };
    (document.head || document.documentElement).appendChild(s);
  }

  function show() {
    if (active) return;
    active = true;
    var o = document.createElement('div');
    o.setAttribute('aria-hidden', 'true');
    o.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#000;display:flex;align-items:center;justify-content:center;opacity:1;transition:opacity ' + FADE + 'ms ease;';
    var box = document.createElement('div');
    box.style.cssText = 'width:min(70vw,420px);height:min(70vw,420px);';
    o.appendChild(box);
    (document.body || document.documentElement).appendChild(o);
    loadLib(function () {
      try { window.lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: true, path: ANIM }); } catch (e) {}
    });
    setTimeout(function () {
      o.style.opacity = '0';
      setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); active = false; }, FADE);
    }, DURATION);
  }

  var wasContact = isContact(location.pathname);

  function check() {
    var now = isContact(location.pathname);
    if (now && !wasContact) show();
    wasContact = now;
  }

  var push = history.pushState;
  history.pushState = function (state, title, url) {
    try {
      if (url != null) {
        var u = new URL(String(url), location.href);
        if (u.origin === location.origin && isContact(u.pathname) && !isContact(location.pathname)) show();
      }
    } catch (e) {}
    var r = push.apply(this, arguments);
    wasContact = isContact(location.pathname);
    return r;
  };

  window.addEventListener('popstate', check);
  setInterval(check, 150);

  if (wasContact) show();
  loadLib(function () {});
  try { fetch(ANIM).catch(function () {}); } catch (e) {}
})();