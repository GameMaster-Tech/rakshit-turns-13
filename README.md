# Orbit Thirteen

A birthday present for **Rakshit Khanna**, who turns 13 on 28 December 2026.

**Live site:** <https://rakshit-turns-13.vercel.app>

A single-page, retro-futurist birthday experience with a launch countdown, an interactive 13-item flight manifest, a cake with 13 candles to blow out, a random birthday transmission machine, and a letter for the road.

## Run it locally

No build step is needed. The site is plain HTML, CSS, and JavaScript.

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

## Files

- `index.html` — page structure, copy, and asset links
- `styles.css` — base styles, buttons, hero copy, countdown
- `styles-orbit-art.css` — orbit artwork and ticker
- `styles-sections.css` — shared section pieces and manifest
- `styles-cake.css` — cake bay
- `styles-finale.css` — wish machine, letter, and footer
- `styles-dialog.css` — launch dialog
- `styles-motion.css` — animations, responsive rules, and reduced-motion support
- `orbit-core.js` — starfield, confetti, and shared helpers
- `orbit-countdown.js` — birthday countdown
- `orbit-launch.js` — launch dialog markup and countdown sequence
- `orbit-manifest.js` — manifest items and ticker clone
- `orbit-fun.js` — manifest, cake bay, and wish machine interactions
- `favicon.svg` — orbit favicon

## Deploy

The site is static and deploys to Vercel with no build command and no output directory.
