/* ------------------------------------------------------------------
   Contact form: paste the URL from a form service (e.g. Formspree)
   between the quotes to have messages delivered by email. While this
   is empty, the form opens the visitor's own email app instead.
------------------------------------------------------------------- */
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = 'info@ukoms.co.uk';

document.documentElement.classList.add('js');

/* Mobile menu */
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});
matchMedia('(min-width:1000px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

/* Contact form */
const form = document.querySelector('.form');
if (form) {
  const status = form.querySelector('.status');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // filled in only by spam bots
    if (!FORM_ENDPOINT) {
      const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(body)}`;
      status.textContent = `Your email app should now open with your message ready to send. If it doesn’t, please email ${CONTACT_EMAIL}.`;
      return;
    }
    const btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = 'Thank you. Your message has been sent.';
    } catch {
      status.textContent = `Sorry, your message could not be sent. Please email ${CONTACT_EMAIL}.`;
    }
    btn.disabled = false;
  });
}

/* Home page hero: slowly drifting specks under a soft light */
const canvas = document.querySelector('.hero canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const pause = document.querySelector('.pause');
  let w, h, dots = [], frame = 0, last = 0, time = 0;
  const rand = (a, b) => a + Math.random() * (b - a);

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = Array.from({ length: Math.round(Math.min(w * h / 4500, 220)) }, () => {
      const depth = Math.random() ** 3;
      return { x: rand(0, w), y: rand(0, h), r: .6 + depth * 3.4, a: rand(.12, .4), vx: rand(-5, 5), vy: rand(-8, -1), p: rand(0, 6.3) };
    });
    draw(0);
  }
  function draw(dt) {
    time += dt;
    ctx.clearRect(0, 0, w, h);
    const x = w * (.73 + .08 * Math.sin(time / 9));
    const light = ctx.createRadialGradient(x, -h * .1, 0, x, -h * .1, Math.max(h, w * .4));
    light.addColorStop(0, 'rgba(70,160,220,.5)');
    light.addColorStop(1, 'rgba(70,160,220,0)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, w, h);
    for (const d of dots) {
      d.x = (d.x + d.vx * dt + w + 10) % (w + 10);
      d.y = (d.y + d.vy * dt + h + 10) % (h + 10);
      ctx.fillStyle = `rgba(110,185,235,${d.a * (.75 + .25 * Math.sin(time + d.p))})`;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.3); ctx.fill();
    }
  }
  function loop(t) {
    draw(last ? Math.min((t - last) / 1000, .1) : 0);
    last = t;
    frame = requestAnimationFrame(loop);
  }
  function setPaused(paused) {
    cancelAnimationFrame(frame);
    last = 0;
    pause.setAttribute('aria-pressed', paused);
    if (!paused) frame = requestAnimationFrame(loop);
  }
  resize();
  new ResizeObserver(() => { if (canvas.clientWidth !== w || canvas.clientHeight !== h) resize(); }).observe(canvas);
  pause.hidden = false;
  pause.addEventListener('click', () => setPaused(pause.getAttribute('aria-pressed') !== 'true'));
  setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);
}
