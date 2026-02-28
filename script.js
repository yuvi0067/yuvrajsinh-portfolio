// Cursor Glow
const glow = document.getElementById('cursor-glow');
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
document.addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  glow.style.left = mx + 'px';
  glow.style.top = my + 'px';
}, { passive: true });

// Particles Canvas
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W, H;
const COLS = ['rgba(124,58,237,', 'rgba(59,130,246,', 'rgba(34,211,238,', 'rgba(168,85,247,'];
const PARTICLE_COUNT = 60; // Optimized from 80

function resize() {
  W = canvas.width = innerWidth;
  H = canvas.height = innerHeight;
}
resize();
window.addEventListener('resize', resize, { passive: true });

const pts = Array.from({ length: PARTICLE_COUNT }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: Math.random() * 1.6 + 0.4,
  dx: (Math.random() - 0.5) * 0.3,
  dy: (Math.random() - 0.5) * 0.3,
  life: Math.random(),
  speed: Math.random() * 0.004 + 0.002,
  col: COLS[Math.floor(Math.random() * COLS.length)]
}));

let animationId;
function draw() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach(p => {
    p.life += p.speed;
    if (p.life > 1) p.life = 0;
    const a = Math.sin(p.life * Math.PI) * 0.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.col + a + ')';
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) {
      p.x = Math.random() * W;
      p.y = Math.random() * H;
    }
    const d = Math.hypot(p.x - mx, p.y - my);
    if (d < 150) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mx, my);
      ctx.strokeStyle = `rgba(124,58,237,${(1 - d / 150) * 0.14})`;
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
  });
  animationId = requestAnimationFrame(draw);
}
draw();

// Scroll Reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 120);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.timeline-item').forEach(el => io.observe(el));

// Typewriter Effect
const titleEl = document.getElementById('hero-title');
const words = ['AI-Powered Project Manager', 'Agile Delivery Expert', 'Sprint & Release Leader'];
let wIdx = 0, cIdx = 0, deleting = false;
let typeTimeout;

function typeLoop() {
  const word = words[wIdx];
  if (!deleting) {
    cIdx++;
    titleEl.innerHTML = `<span class="prefix">&gt;&nbsp;</span><span class="typed">${word.slice(0, cIdx)}</span><span class="caret"></span>`;
    if (cIdx === word.length) {
      deleting = true;
      typeTimeout = setTimeout(typeLoop, 2200);
      return;
    }
    typeTimeout = setTimeout(typeLoop, 55);
  } else {
    cIdx--;
    titleEl.innerHTML = `<span class="prefix">&gt;&nbsp;</span><span class="typed">${word.slice(0, cIdx)}</span><span class="caret"></span>`;
    if (cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
      typeTimeout = setTimeout(typeLoop, 400);
      return;
    }
    typeTimeout = setTimeout(typeLoop, 28);
  }
}
setTimeout(typeLoop, 1100);

// Counter Animation
const coObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = target / 40;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.floor(cur) + suffix;
      if (cur >= target) clearInterval(t);
    }, 35);
    coObs.unobserve(el);
  });
});
document.querySelectorAll('.stat-num[data-target]').forEach(el => coObs.observe(el));

// Cleanup memory on unload
window.addEventListener('beforeunload', () => {
  cancelAnimationFrame(animationId);
  clearTimeout(typeTimeout);
  io.disconnect();
  coObs.disconnect();
});
