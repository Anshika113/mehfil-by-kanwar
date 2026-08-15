# Mehfil by Kanwar — restaurant demo (Theme 1)

Upscale North Indian restaurant, Hazratganj Lucknow. Four pages: Home, Menu,
Private Dining, Reserve. One job — get a table reservation.

React (Vite) frontend + FastAPI backend. **No database.** Content is served from
`backend/app/content.py`; form submissions are held in memory and dropped on
restart. That is intentional for a pitch demo.

---

## Run it

**Frontend only** (enough to show a client — the site falls back to
`frontend/src/data/site.js` when the API is off):

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

**With the API:**

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000    # docs at /docs
```

Vite proxies `/api/*` to `127.0.0.1:8000`, so there's no hardcoded URL in the
React code. Production build: `npm run build` → `frontend/dist`.

---

## The scroll / white-screen fix

Three separate causes. All three are handled in `frontend/src/styles/global.css`
(section 1) — worth knowing which is which, because the same bug will show up in
the other nine demos.

| Symptom | Cause | Fix |
|---|---|---|
| White flash above the header on scroll-up, or below the footer on scroll-down | Rubber-band overscroll shows the **html** background, not the app's | `html, body { background: #1C1420 }` + `overscroll-behavior: none` + `<meta name="theme-color">` |
| Blank area under the footer that **grows** the more you scroll | Scroll-reveal elements sit `translateY(26px)` before animating in — that's real layout overflow | `#root { overflow-x: clip }` (clip, not hidden — `hidden` would break `position: sticky`) |
| Gap under the first screen on mobile | `100vh` is taller than the visible viewport because of the URL bar | `100svh` / `100dvh` everywhere |

Two more, handled in the components: the nav goes solid plum the moment it
leaves the hero (`.nav.is-stuck`) so scrolling back up can't reveal a
transparent strip, and the tasting-menu cards live in an `overflow: hidden`
sticky stage so a card mid-flight can never add page height.

---

## 3D

- **Hero** — three layers on separate Z planes inside a `perspective: 900px` box
  (room → candle haze → vignette). Slow ambient drift, no scroll-parallax, so
  nothing can overflow.
- **Tasting menu (signature element)** — seven courses on a sticky 3D stage.
  Scroll progress maps to a course index; each card rises out of depth, holds at
  Z = 0, then passes over the viewer and away. Progress dots on the left.
- **`Tilt3D`** — pointer-driven perspective tilt on the chef portrait, the six
  signature dish cards and the two private rooms. Inner elements use
  `.tilt__lift` to sit forward on Z, which is what reads as depth rather than a
  flat rotation. Off for touch and for `prefers-reduced-motion`.
- **Buttons** lift 14px on Z on hover; brass fill wipes up from below.

`prefers-reduced-motion: reduce` turns all of it off, and the tasting menu falls
back to a plain readable list.

---

## Images

`frontend/public/` ships with 23 generated placeholder plates — dark atmospheric
frames in the site's own palette, each captioned with what belongs there. They
are not stock photos; they exist so the demo looks finished instead of showing
empty boxes.

To swap in the client's real photography, drop a WebP with the **same filename**
into `frontend/public/`. Nothing else changes.

| File | Ratio | Where it shows |
|---|---|---|
| `hero-poster.webp` | 16:9 | Hero background |
| `chef-kanwar.webp` | 4:5 | Chef's note |
| `baithak-room.webp`, `durbar-room.webp` | 16:10 | Private dining |
| 19 dish files (`gilafi-seekh.webp` … `kulfi-falooda.webp`) | 3:4 | Menu + signature cards |

To regenerate the placeholders after editing the dish list:
`python tools/make_placeholders.py`

### If images don't appear

**Check whether the backend is running.** The frontend asks the API first and
only falls back to `src/data/site.js`. If uvicorn is up with an older
`app/content.py` where `photo` is `null`, the API answer wins and every card
shows the placeholder — even though the files are on disk and return 200. Fix:
restart uvicorn so it picks up the current `content.py`, or stop it entirely and
let the frontend use its own data.

Both files must agree. `backend/app/content.py` and `frontend/src/data/site.js`
hold the same content in the same shape — edit one, edit the other.

A missing or corrupt file is safe: the `<img>` drops itself on error and the
captioned placeholder shows through instead of a blank frame.

---

## Swapping in a client

Two files hold everything: `backend/app/content.py` and
`frontend/src/data/site.js` (same shapes — keep them in sync).

1. Name, NAP, phone, WhatsApp number, hours, geo → both files. **The NAP must
   match the Google Business Profile letter for letter.**
2. Menu sections and dishes → `MENU_SECTIONS`. Mark six dishes
   `signature: true` — those are the only ones that get a photo.
3. Tasting menu courses → `TASTING_MENU` (7 works best visually; 5–9 is fine).
4. Photos: overwrite the files in `frontend/public/` — see the Images section
   above. Keep the filenames.
5. Hero video: uncomment the `<video>` block in `pages/Home.jsx`, add an 8s
   muted loop to `public/`, delete the `<img className="hero__still">`.

## Already in

Floating WhatsApp button with pre-filled `wa.me` message · click-to-call ·
sticky mobile bar (2 actions only) · Google Maps embed + Get directions ·
reviews block wired to the API · Restaurant schema with `servesCuisine`,
`priceRange`, `acceptsReservations`, opening hours · NAP and hours as real text
in the footer · lazy-loaded images · visible keyboard focus · skip link ·
reduced-motion respected · privacy page.

## Still to do before a client sees it

- Real photos over the generated placeholders, and the hero video loop
- Swap the reviews block for the live Google widget (or proxy the Places API
  through `/api/reviews` — the endpoint is already there)
- PageSpeed before/after screenshot vs their current site or JustDial listing
- Test the WhatsApp button on the actual phone you'll demo with
