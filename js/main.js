/* ============================================================
   MAIN.JS — App bootstrap
   Content rendering · envelope opening · music · gallery
   lightbox · share & copy · save-the-date · scroll reveals
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

document.addEventListener('DOMContentLoaded', () => {
  renderDynamicContent();
  initCountdown();
  initGoldenParticles('welcome-particles');
  initGoldenParticles('hero-particles', { density: 26000, maxCount: 55 });
  initFallingPetals('petals-container', 14);
  bindWelcomeScreen();
  bindMusicControl();
  bindGallery();
  bindShareButtons();
  bindCalendarButtons();
  initScrollReveals();
});

/* ============================================================
   1. CONTENT RENDERING (from WEDDING_CONFIG)
   ============================================================ */
function renderDynamicContent() {
  const cfg = WEDDING_CONFIG;

  const bind = (attr, value) => {
    if (!value) return;
    $$('[' + attr + ']').forEach(el => { el.textContent = value; });
  };

  bind('data-bride-first', cfg.couple.brideFirstName);
  bind('data-groom-first', cfg.couple.groomFirstName);
  bind('data-bride-full', cfg.couple.brideFullName);
  bind('data-groom-full', cfg.couple.groomFullName);
  bind('data-tagline', cfg.couple.tagline);
  bind('data-wedding-date', cfg.wedding.weddingDateDisplay);
  bind('data-invocation', cfg.blessing.invocation);
  bind('data-venue-name', cfg.venue.name);
  bind('data-venue-address', cfg.venue.addressLine1 + ', ' + cfg.venue.addressLine2);
  bind('data-family-bride-heading', cfg.families.bride.heading);
  bind('data-family-bride-member', cfg.families.bride.memberName);
  bind('data-family-groom-heading', cfg.families.groom.heading);
  bind('data-family-groom-member', cfg.families.groom.memberName);
  bind('data-grandfather-caption', cfg.families.bride.grandfatherCaption);
  bind('data-grandfather-role', cfg.families.bride.grandfatherRole);
  bind('data-parents-caption', cfg.families.bride.parentsCaption);
  bind('data-parents-role', cfg.families.bride.parentsRole);
  bind('data-brother-caption', cfg.families.bride.brotherCaption);
  bind('data-brother-role', cfg.families.bride.brotherRole);
  bind('data-groom-names-note', cfg.families.groom.namesNote);
  bind('data-invite-line1', cfg.invitationMessage.line1);
  bind('data-invite-line2', cfg.invitationMessage.line2);
  bind('data-blessing-line1', cfg.finalBlessing.line1);
  bind('data-blessing-line2', cfg.finalBlessing.line2);

  /* Countdown celebration message (shown after the wedding date) */
  $$('[data-celebration-title]').forEach(el => { el.textContent = cfg.celebration.title; });
  $$('[data-celebration-message]').forEach(el => { el.textContent = cfg.celebration.message; });

  /* Names + dates that always render (even when empty strings) */
  $$('[data-wedding-date-long]').forEach(el => { el.textContent = cfg.wedding.weddingDateLong; });
  $$('[data-couple-signature]').forEach(el => {
    el.textContent = cfg.couple.brideFirstName + ' & ' + cfg.couple.groomFirstName;
  });
  $$('[data-wedding-year]').forEach(el => { el.textContent = new Date(cfg.wedding.weddingDateISO).getFullYear(); });

  /* Venue links */
  const mapsBtn = $('#maps-directions-btn');
  if (mapsBtn) mapsBtn.href = cfg.venue.googleMapsDirectionsUrl;
  const mapEmbed = $('#venue-map-embed');
  if (mapEmbed) mapEmbed.src = cfg.venue.googleMapsEmbedUrl;

  renderEventCards(cfg.events);
  renderPortraits(cfg.media);
  renderGallery(cfg.media.gallery);
  renderFamilies(cfg.families);
}

/* ---------- Family sections ---------- */
function renderFamilies(families) {
  if (!families) return;

  /* Bride's family — details list (Grandfather / Father / Mother / Brother) */
  const list = $('#bride-family-list');
  if (list && families.bride.details) {
    list.innerHTML = families.bride.details.map(m =>
      '<li><span class="rel">' + m.relation + '</span>' + m.name + '</li>'
    ).join('');
  }

  /* Grandfather and brother separate; parents TOGETHER in one photograph */
  setPortrait('bride-grandfather-photo', families.bride.grandfatherPhoto,
    'Grandfather of the bride — ' + families.bride.grandfatherCaption);
  setPortrait('bride-parents-photo', families.bride.parentsPhoto,
    'Parents of the bride — ' + families.bride.parentsCaption);
  setPortrait('brother-photo', families.bride.brotherPhoto,
    'Brother of the bride — ' + families.bride.brotherCaption);

  /* Groom's family — two group photographs */
  const wrap = $('#groom-family-photos');
  if (wrap && families.groom.groupPhotos) {
    wrap.innerHTML = families.groom.groupPhotos.map((g, i) =>
      '<figure class="family-photo">' +
        '<div class="family-frame" id="groom-family-photo-' + (i + 1) + '"></div>' +
        '<figcaption><span class="family-caption">' + (g.caption || '&nbsp;') + '</span></figcaption>' +
      '</figure>'
    ).join('');
    families.groom.groupPhotos.forEach((g, i) => {
      if (g.src) {
        setPortrait('groom-family-photo-' + (i + 1), g.src, 'Groom\'s family group photograph ' + (i + 1));
      } else {
        const el = document.getElementById('groom-family-photo-' + (i + 1));
        if (el) el.innerHTML = '<div class="photo-placeholder"><div class="icon">❀</div><div>Add photo:<br>' + 'groom-family-group-0' + (i + 1) + '.jpg</div></div>';
      }
    });
  }
}

/* ---------- Event icons (inline SVG, stroke = currentColor) ---------- */
const EVENT_ICONS = {
  tilak: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 22c-5 7-5 15 0 21 5-6 5-14 0-21z"/><circle cx="32" cy="14" r="2.6"/><path d="M20 50h24"/><path d="M26 56h12" opacity=".55"/></g></svg>',
  haldi: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 34a18 13 0 0 0 36 0z"/><path d="M22 34c0-7 4.5-11 10-11s10 4 10 11"/><path d="M32 17v-4"/><circle cx="32" cy="10" r="2.4"/><path d="M12 54h40" opacity=".55"/></g></svg>',
  mandap: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 24 32 10l22 14"/><circle cx="32" cy="7" r="2.2"/><path d="M16 24v26M32 24v26M48 24v26"/><path d="M12 50h40"/><path d="M24 34c3 2 5 2 8 0 3 2 5 2 8 0" opacity=".6"/></g></svg>',
  doli: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 38h20v7H22z"/><path d="M25 38v-8h14v8"/><path d="M25 30c2-6 12-6 14 0"/><circle cx="32" cy="21" r="1.8"/><path d="M20 45l-6 5M44 45l6 5"/><path d="M12 55h40" opacity=".55"/></g></svg>',
};

function renderEventCards(events) {
  const container = $('#events-grid');
  if (!container) return;
  container.innerHTML = events.map((ev, i) => `
    <article class="event-card theme-${ev.theme} reveal" style="--rd:${(i % 2) * 0.12}s">
      <div class="event-icon">${EVENT_ICONS[ev.icon] || EVENT_ICONS.mandap}</div>
      <h3 class="event-title">${ev.title}</h3>
      <div class="event-date">${ev.date}</div>
      <div class="event-time ${ev.time ? '' : 'time-tbd'}">${ev.time}</div>
      <p class="event-desc">${ev.description}</p>
    </article>
  `).join('');
  observeReveals(container);
}

/* ---------- Portraits ---------- */
function renderPortraits(media) {
  setPortrait('bride-photo-wrap', media.bridePortrait, WEDDING_CONFIG.couple.brideFullName + ' — the bride');
  setPortrait('groom-photo-wrap', media.groomPortrait, WEDDING_CONFIG.couple.groomFullName + ' — the groom');
  setImgDirect('hero-bride-img', media.bridePortrait, WEDDING_CONFIG.couple.brideFullName + ' — the bride');
  setImgDirect('hero-groom-img', media.groomPortrait, WEDDING_CONFIG.couple.groomFullName + ' — the groom');
}

function setPortrait(wrapId, src, alt) {
  const wrap = document.getElementById(wrapId);
  if (!wrap) return;
  const img = new Image();
  img.onload = () => {
    wrap.innerHTML = '<img src="' + src + '" alt="' + alt + '" decoding="async">';
  };
  img.onerror = () => {
    wrap.innerHTML = '<div class="photo-placeholder"><div class="icon">❀</div><div>Add photo: ' + src.split('/').pop() + '</div></div>';
  };
  img.src = src;
}

function setImgDirect(imgId, src, alt) {
  const img = document.getElementById(imgId);
  if (!img || !src) return;
  img.src = src;
  img.alt = alt;
}

/* ---------- Gallery (editorial masonry) ---------- */
function renderGallery(items) {
  const grid = $('#gallery-grid');
  if (!grid) return;
  grid.innerHTML = items.map((item, i) => {
    if (!item.src) {
      return '<figure class="gallery-item is-empty reveal" style="--rd:' + (i % 3) * 0.1 + 's" aria-label="Reserved photo slot">' +
        '<div class="gallery-empty"><span class="icon">❀</span><span>' + item.label + '</span></div></figure>';
    }
    const full = item.full || item.src;
    return '<figure class="gallery-item reveal" style="--rd:' + (i % 3) * 0.1 + 's" data-full="' + full + '" data-label="' + item.label + '" tabindex="0" role="button" aria-label="Open photo: ' + item.label + '">' +
      '<img src="' + item.src + '" alt="' + item.label + '" loading="lazy" decoding="async">' +
      '<figcaption class="gallery-label">' + item.label + '</figcaption></figure>';
  }).join('');
  observeReveals(grid);
}

/* ============================================================
   2. WELCOME SCREEN / ENVELOPE
   ============================================================ */
let invitationOpened = false;

function bindWelcomeScreen() {
  const btn = $('#open-invitation-btn');
  const envelope = $('#envelope');
  const overlay = $('#welcome-screen');

  const open = () => {
    if (invitationOpened) return;
    invitationOpened = true;

    envelope.classList.add('open');
    petalBurst('welcome-petals', 26);
    startBackgroundMusic();

    setTimeout(() => {
      overlay.classList.add('leaving');
      document.body.classList.remove('pre-open');
      $('#hero').classList.add('revealed');
    }, 1150);

    setTimeout(() => {
      overlay.classList.add('gone');
      stopWelcomeParticles();
    }, 2050);
  };

  if (btn) btn.addEventListener('click', open);
  if (envelope) envelope.addEventListener('click', open);

  function stopWelcomeParticles() {
    const canvas = $('#welcome-particles');
    if (canvas) canvas.style.display = 'none';
  }
}

/* ============================================================
   3. BACKGROUND MUSIC (starts only after user interaction)
   ============================================================ */
let audioStarted = false;

function setupAudio() {
  const audio = $('#bg-music');
  if (!audio || audio.dataset.ready) return audio;
  audio.src = WEDDING_CONFIG.media.backgroundMusic;
  audio.volume = 0;
  audio.dataset.ready = 'true';
  return audio;
}

function startBackgroundMusic() {
  const audio = setupAudio();
  const btn = $('#music-toggle-btn');
  if (!audio) return;

  /* Gentle fade-in */
  audio.play().then(() => {
    audioStarted = true;
    const fade = setInterval(() => {
      audio.volume = Math.min(0.65, audio.volume + 0.05);
      if (audio.volume >= 0.65) clearInterval(fade);
    }, 90);
    updateMusicButton(true);
  }).catch(() => {
    updateMusicButton(false);
  });
}

function bindMusicControl() {
  const btn = $('#music-toggle-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const audio = setupAudio();
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => updateMusicButton(true)).catch(() => updateMusicButton(false));
    } else {
      audio.pause();
      updateMusicButton(false);
    }
  });
}

function updateMusicButton(playing) {
  const btn = $('#music-toggle-btn');
  if (!btn) return;
  btn.dataset.playing = playing ? 'true' : 'false';
  btn.setAttribute('aria-label', playing ? 'Mute background music' : 'Play background music');
  btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
}

/* ============================================================
   4. GALLERY LIGHTBOX (prev / next / swipe / keyboard)
   ============================================================ */
let lightboxItems = [];
let lightboxIndex = 0;

function bindGallery() {
  const lightbox = $('#lightbox');
  if (!lightbox) return;
  const imgEl = $('#lightbox-img');
  const capEl = $('#lightbox-caption');
  const countEl = $('#lightbox-counter');

  const openLightbox = (items, index) => {
    lightboxItems = items;
    lightboxIndex = index;
    renderLightbox();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
  };

  const step = (dir) => {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + dir + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  };

  function renderLightbox() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    imgEl.src = item.full;
    imgEl.alt = item.label;
    capEl.textContent = item.label;
    countEl.textContent = (lightboxIndex + 1) + ' / ' + lightboxItems.length;
  }

  document.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item && item.dataset.full) {
      const items = $$('.gallery-item[data-full]').map(el => ({
        full: el.dataset.full, label: el.dataset.label || '',
      }));
      const index = items.findIndex(el => el.full === item.dataset.full && el.label === item.dataset.label);
      openLightbox(items, Math.max(0, index));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  /* Keyboard focus entry */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const item = e.target.closest && e.target.closest('.gallery-item[data-full]');
    if (item) { e.preventDefault(); item.click(); }
  });

  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click', () => step(-1));
  $('#lightbox-next').addEventListener('click', () => step(1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  /* Touch swipe */
  let touchX = 0;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 48) step(delta > 0 ? -1 : 1);
  }, { passive: true });
}

/* ============================================================
   5. SHARE — WhatsApp + copy invitation link
   ============================================================ */
function bindShareButtons() {
  const cfg = WEDDING_CONFIG;
  const waBtn = $('#whatsapp-share-btn');
  if (waBtn) {
    const text = encodeURIComponent(cfg.site.shareText + '\n' + cfg.site.url);
    waBtn.href = 'https://wa.me/?text=' + text;
  }

  const copyBtn = $('#copy-link-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const url = cfg.site.url;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
        } else {
          const ta = document.createElement('textarea');
          ta.value = url;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        showToast('Invitation link copied ♥');
      } catch (err) {
        showToast('Could not copy — please copy: ' + url);
      }
    });
  }
}

let toastTimer = null;
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ============================================================
   6. SAVE THE DATE — .ics download + Google Calendar
   ============================================================ */
function bindCalendarButtons() {
  const icsBtn = $('#ics-download-btn');
  if (icsBtn) icsBtn.addEventListener('click', downloadICS);

  const gcalBtn = $('#gcal-btn');
  if (gcalBtn) {
    const cfg = WEDDING_CONFIG;
    const details = encodeURIComponent('Wedding of ' + cfg.couple.brideFullName + ' & ' + cfg.couple.groomFullName + '\nVenue: ' + cfg.venue.fullAddress);
    gcalBtn.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent('Wedding — ' + cfg.couple.brideFirstName + ' & ' + cfg.couple.groomFirstName) +
      '&dates=20270427/20270428' +
      '&details=' + details +
      '&location=' + encodeURIComponent(cfg.venue.fullAddress);
  }
}

function icsDate(isoDay) {
  return isoDay; /* already YYYYMMDD */
}

function toDateStamp(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + m + day;
}

function downloadICS() {
  const cfg = WEDDING_CONFIG;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rimjhim Yesh Vardhan Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
  ];

  cfg.events.forEach((ev) => {
    const start = toDateStamp(ev.date);
    if (!start) return;
    const end = toDateStamp(new Date(new Date(ev.date).getTime() + 86400000).toDateString());
    lines.push(
      'BEGIN:VEVENT',
      'UID:' + start + '-' + ev.title.replace(/\s+/g, '').toLowerCase() + '@rimjhim-yeshvardhan.wedding',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      'DTSTART;VALUE=DATE:' + icsDate(start),
      'DTEND;VALUE=DATE:' + icsDate(end),
      'SUMMARY:' + ev.title + ' — ' + cfg.couple.brideFirstName + ' & ' + cfg.couple.groomFirstName,
      'DESCRIPTION:' + (ev.time ? 'Time: ' + ev.time + '. ' : '') + 'Venue: ' + cfg.venue.fullAddress,
      'LOCATION:' + cfg.venue.fullAddress,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Rimjhim-Yesh-Vardhan-Wedding.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast('Save-the-date file downloaded');
}

/* ============================================================
   7. SCROLL REVEALS
   ============================================================ */
const revealObserver = ('IntersectionObserver' in window) && !REDUCED_MOTION
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' })
  : null;

function observeReveals(root = document) {
  $$('.reveal', root).forEach((el) => {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add('in');
  });
}

function initScrollReveals() {
  observeReveals(document);
}
