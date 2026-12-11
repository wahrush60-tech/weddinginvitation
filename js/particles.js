/* ============================================================
   PARTICLES.JS — Golden floating particles + falling petals
   Lightweight canvas engine: DPR-aware, twinkles, pauses when
   the tab is hidden, respects prefers-reduced-motion.
   ============================================================ */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initGoldenParticles(canvasId, opts = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || REDUCED_MOTION) return;

  const ctx = canvas.getContext('2d');
  const settings = Object.assign({ density: 16000, maxCount: 90 }, opts);
  let particles = [];
  let rafId = null;
  let running = false;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles(Math.min(settings.maxCount, Math.round(rect.width * rect.height / settings.density)));
  }

  function createParticles(count) {
    const w = canvas.width / (Math.min(window.devicePixelRatio || 1, 2));
    const h = canvas.height / (Math.min(window.devicePixelRatio || 1, 2));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.7 + 0.5,
      vy: -(Math.random() * 0.28 + 0.06),
      vx: (Math.random() - 0.5) * 0.22,
      base: Math.random() * 0.45 + 0.25,
      phase: Math.random() * Math.PI * 2,
      twinkle: Math.random() * 1.6 + 0.5,
      bokeh: Math.random() < 0.12,
    }));
  }

  function draw(time) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(time * 0.0004 + p.phase) * 0.12;
      if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
      if (p.x < -8) p.x = w + 8;
      if (p.x > w + 8) p.x = -8;

      const alpha = p.base * (0.55 + 0.45 * Math.sin(time * 0.001 * p.twinkle + p.phase));

      if (p.bokeh) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, 'rgba(232,199,138,' + (alpha * 0.85).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(232,199,138,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(226,192,130,' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (running || REDUCED_MOTION) return;
    running = true;
    rafId = requestAnimationFrame(draw);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
  }

  resize();
  start();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
}

/* ---------- Falling petals (soft gold shapes, CSS-driven) ---------- */
function initFallingPetals(containerId, petalCount = 14) {
  const container = document.getElementById(containerId);
  if (!container || REDUCED_MOTION) return;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = (Math.random() * 100) + '%';
    const size = 9 + Math.random() * 10;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.animationDuration = (9 + Math.random() * 9) + 's, ' + (3 + Math.random() * 3) + 's';
    petal.style.animationDelay = (Math.random() * 12) + 's, ' + (Math.random() * 2) + 's';
    petal.style.opacity = (0.35 + Math.random() * 0.4).toFixed(2);
    container.appendChild(petal);
  }
}

/* ---------- One-off petal burst (envelope opening) ---------- */
function petalBurst(containerId, count = 26) {
  const container = document.getElementById(containerId);
  if (!container || REDUCED_MOTION) return;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal-burst';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 120 + Math.random() * 260;
    petal.style.setProperty('--bx', (Math.cos(angle) * dist).toFixed(0) + 'px');
    petal.style.setProperty('--by', (Math.sin(angle) * dist + 180).toFixed(0) + 'px');
    petal.style.setProperty('--br', (Math.random() * 720 - 360).toFixed(0) + 'deg');
    const size = 9 + Math.random() * 9;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.left = '50%';
    petal.style.top = '46%';
    petal.style.animationDuration = (1.4 + Math.random() * 1.4).toFixed(2) + 's';
    petal.style.animationDelay = (Math.random() * 0.35).toFixed(2) + 's';
    container.appendChild(petal);
    setTimeout(() => petal.remove(), 3200);
  }
}
