# Rimjhim ♥ Yesh Vardhan — Royal Wedding Invitation Website

A premium, fully responsive royal Indian wedding invitation website.
Emerald velvet · antique gold · ivory & champagne · Mughal arches · palace aesthetics.

## 1. Project Structure

```
index.html                   Main page (welcome envelope + all sections)
css/
  base.css                    Design tokens, typography, shared components
  welcome.css                 Opening envelope experience
  hero.css                    Palace hero + sticky controls
  content-sections.css        Portraits, invitation message, events, countdown
  final-sections.css          Gallery, lightbox, venue, family, blessings, footer
js/
  config.js                   *** EDIT ALL WEDDING DETAILS HERE ***
  particles.js                Golden particles, petals, petal burst
  countdown.js                Live countdown + celebration mode
  main.js                     App bootstrap (rendering, music, gallery, share, .ics)
assets/
  images/                     Photos (see table below)
  images/originals/           Untouched original uploads — keep as backup
  audio/                      Background music
backup-YYYYMMDD/              Snapshot of the site before this upgrade
```

## 2. Photos

The real photographs are already wired in. Originals are preserved in
`assets/images/originals/` — faces are never generated, swapped or altered;
the site versions are only natural colour/exposure correction and cropping.

| Purpose                    | File                                        |
|----------------------------|---------------------------------------------|
| Bride — framed portrait    | `assets/images/bride-rimjhim-portrait.jpg`  |
| Groom — framed portrait    | `assets/images/groom-yesh-vardhan-portrait.jpg` |
| Bride — full photo         | `assets/images/bride-rimjhim.jpg`           |
| Groom — full photo         | `assets/images/groom-yesh-vardhan.jpg`      |
| Gallery square crops       | `bride-rimjhim-square.jpg`, `groom-yesh-vardhan-square.jpg` |

**To add more gallery photos:** drop files into `assets/images/` and add items
to `media.gallery` in `js/config.js`:

```js
{ src: "assets/images/gallery-1.jpg", full: "assets/images/gallery-1.jpg", label: "Sangeet Night" }
```

Slots with an empty `src: ""` show an elegant "reserved" placeholder.

## 3. Background Music

`assets/audio/wedding-music.mp3` already works. Music starts **only after**
the guest taps "Open Invitation" (never before interaction) and can be muted
with the floating speaker button.

## 4. Editing Wedding Details (no coding required)

Everything lives in **`js/config.js`**:

- Couple names, tagline, invocation line
- Wedding date + long display date
- **Event times** (currently blank — fill in `time:` when confirmed)
- Venue + Google Maps links (replace with exact share link / coordinates when available)
- Family name & details (placeholder until provided)
- Invitation wording, final blessing, celebration message
- `site.url` — set to your live URL after deploying (used by WhatsApp share + copy link)

## 5. Run Locally

```bash
cd "royal wedding invitation"
python -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly also works in most browsers.)

## 6. Deploy (free)

**GitHub Pages** — push the folder to a repo → Settings → Pages → deploy from `main` / root.

**Netlify / Vercel** — drag-and-drop the folder at netlify.com/drop.
Then copy your live URL into `js/config.js → site.url` and update `og:image`
in `index.html` so WhatsApp shows a photo preview when the link is shared.

## 7. Notes

- No frameworks, no build step, zero dependencies — pure HTML/CSS/JS.
- Mobile-first: no horizontal scroll, 48px touch targets, lazy-loaded gallery.
- Countdown anchored to Asia/Kolkata via the `+05:30` ISO offset.
- Honors `prefers-reduced-motion`; keyboard + screen-reader friendly lightbox.
- After the wedding date the countdown gracefully switches to a celebration message.
