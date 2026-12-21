// The robot in the top section: waves when the page opens or when clicked,
// and turns its head and eyes toward the cursor (or finger).
{
  const bot = document.getElementById('bot');
  const svg = bot.querySelector('svg');
  const head = document.getElementById('head');
  const pl = document.getElementById('pl'), pr = document.getElementById('pr');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let target = null, cur = { x: 0, y: 0, t: 0 }, waveTimer;

  function wave() {
    clearTimeout(waveTimer);
    bot.classList.remove('waving');
    void bot.offsetWidth; // restart the animation
    bot.classList.add('waving');
    waveTimer = setTimeout(() => bot.classList.remove('waving'), calm ? 1200 : 2600);
  }

  // Cursor position in the drawing's own coordinates
  function toSvg(e) {
    const r = svg.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 400, y: (e.clientY - r.top) / r.height * 350 };
  }
  addEventListener('pointermove', e => { target = toSvg(e) });
  addEventListener('pointerdown', e => { target = toSvg(e) });
  bot.addEventListener('click', wave);

  function frame() {
    let gx = 0, gy = 0, tilt = 0;
    if (target) {
      const dx = target.x - 200, dy = target.y - 128;
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 220);
      gx = dx / d * 7 * k; gy = dy / d * 6 * k;
      tilt = Math.max(-8, Math.min(8, dx / 40));
    }
    const ease = calm ? 1 : 0.15;
    cur.x += (gx - cur.x) * ease; cur.y += (gy - cur.y) * ease; cur.t += (tilt - cur.t) * ease;
    pl.setAttribute('transform', `translate(${cur.x} ${cur.y})`);
    pr.setAttribute('transform', `translate(${cur.x} ${cur.y})`);
    head.style.transform = `rotate(${cur.t}deg)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function blink() {
    bot.classList.add('blink');
    setTimeout(() => bot.classList.remove('blink'), 130);
    setTimeout(blink, 2500 + Math.random() * 3500);
  }
  if (!calm) { setTimeout(wave, 600); setTimeout(blink, 3000) }
}
