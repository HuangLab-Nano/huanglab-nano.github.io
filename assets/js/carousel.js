(function () {
  var root = document.getElementById('highlights');
  if (!root) return;
  var slides = root.querySelectorAll('.slide');
  var dots = root.querySelectorAll('.carousel-dots button');
  var i = 0, timer = null, n = slides.length;
  if (n < 2) return;
  function show(k) {
    slides[i].classList.remove('active'); dots[i].classList.remove('active');
    i = (k + n) % n;
    slides[i].classList.add('active'); dots[i].classList.add('active');
  }
  function start() { stop(); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { show(i + 1); }, 6000); }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  root.querySelector('.prev').addEventListener('click', function () { show(i - 1); start(); });
  root.querySelector('.next').addEventListener('click', function () { show(i + 1); start(); });
  dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); start(); }); });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  start();
})();
