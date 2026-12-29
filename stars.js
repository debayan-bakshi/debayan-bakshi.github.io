// Twinkling stars and occasional shooting stars behind the page
(function () {
  var box = document.querySelector('.starfield');
  if (!box) return;
  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext('2d');
  box.appendChild(canvas);
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var w = 0, h = 0, stars = [], meteors = [], nextMeteor = 1000, last = 0;

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    w = box.clientWidth; h = box.clientHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = [];
    for (var i = 0; i < Math.round(w * h / 5500); i++) {
      stars.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + .3,
        phase: Math.random() * 6.28, speed: Math.random() * 1.5 + .5 });
    }
    if (still) draw(0);
  }

  function draw(time) {
    var dt = Math.min(time - last, 50) / 1000; last = time;
    var rgb = document.documentElement.dataset.theme === 'light' ? '150,90,40' : '255,236,210';
    ctx.clearRect(0, 0, w, h);
    stars.forEach(function (s) {
      var a = .55 + .4 * Math.sin(s.phase + time / 1000 * s.speed);
      ctx.fillStyle = 'rgba(' + rgb + ',' + a + ')';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.29); ctx.fill();
    });
    if (!still && time > nextMeteor) {
      meteors.push({ x: Math.random() * w * .8 + w * .3, y: Math.random() * h * .4, age: 0 });
      nextMeteor = time + 1500 + Math.random() * 3000;
    }
    meteors = meteors.filter(function (m) { return m.age < 1.2; });
    meteors.forEach(function (m) {
      m.age += dt; m.x -= 520 * dt; m.y += 300 * dt;
      var a = Math.max(0, Math.sin(Math.PI * m.age / 1.2));
      var tail = ctx.createLinearGradient(m.x, m.y, m.x + 130, m.y - 75);
      tail.addColorStop(0, 'rgba(' + rgb + ',' + a + ')');
      tail.addColorStop(1, 'rgba(' + rgb + ',0)');
      ctx.strokeStyle = tail; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x + 130, m.y - 75); ctx.stroke();
    });
    if (!still) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  document.getElementById('themeToggle').addEventListener('click', function () {
    if (still) setTimeout(function () { draw(0); }, 0);
  });
  resize();
  if (!still) requestAnimationFrame(draw);
})();
