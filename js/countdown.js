/* Cuenta regresiva al lanzamiento.
   La fecha se define en index.html → .countdown[data-release] (ISO 8601 con zona horaria).
   Si la fecha falta o no es válida, se deja el valor estático del HTML. */
(function () {
  'use strict';
  var root = document.querySelector('.countdown');
  if (!root) return;

  var target = Date.parse(root.getAttribute('data-release'));
  if (isNaN(target)) return;

  var els = {
    d: root.querySelector('[data-unit="d"]'),
    h: root.querySelector('[data-unit="h"]'),
    m: root.querySelector('[data-unit="m"]'),
    s: root.querySelector('[data-unit="s"]')
  };
  var last = {};

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  // Cada dígito va en su propio <i> para poder ajustar el ancho del "1" (ver CSS .d1)
  function set(k, v) {
    var t = pad(v);
    if (last[k] === t) return;
    last[k] = t;
    els[k].innerHTML = t.split('').map(function (c) { return '<i class="d' + c + '">' + c + '</i>'; }).join('');
  }

  function tick() {
    var diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
    set('d', Math.floor(diff / 86400));
    set('h', Math.floor((diff % 86400) / 3600));
    set('m', Math.floor((diff % 3600) / 60));
    set('s', diff % 60);
    return diff;
  }

  function loop() {
    if (tick() === 0) return;                 // ya salió: se queda en 00 : 00 : 00 : 00
    setTimeout(loop, 1000 - (Date.now() % 1000)); // sincroniza con el segundo real
  }
  loop();
})();
