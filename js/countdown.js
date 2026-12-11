/* ============================================================
   COUNTDOWN.JS — Live countdown to the wedding (Asia/Kolkata)
   Shows a celebration message once the date has passed.
   ============================================================ */

function initCountdown() {
  const cfg = WEDDING_CONFIG.wedding;
  const targetDate = new Date(cfg.weddingDateISO).getTime();
  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };
  const grid = document.getElementById('countdown-grid');
  const celebration = document.getElementById('countdown-celebration');
  if (!els.days || !grid) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function setValue(el, value) {
    if (el.textContent !== value) {
      el.textContent = value;
      el.classList.remove('tick-pulse');
      void el.offsetWidth; /* restart animation */
      el.classList.add('tick-pulse');
    }
  }

  function showCelebration() {
    grid.classList.add('celebrated');
    if (celebration) celebration.classList.add('visible');
  }

  function tick() {
    let diff = targetDate - Date.now();

    if (diff <= 0) {
      setValue(els.days, '00');
      setValue(els.hours, '00');
      setValue(els.minutes, '00');
      setValue(els.seconds, '00');
      showCelebration();
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    diff -= minutes * 60000;
    const seconds = Math.floor(diff / 1000);

    setValue(els.days, pad(days));
    setValue(els.hours, pad(hours));
    setValue(els.minutes, pad(minutes));
    setValue(els.seconds, pad(seconds));
  }

  tick();
  const timer = setInterval(tick, 1000);
}
