# Flip 7 Scorekeeper

A tiny, dependency-free web scorekeeper for Flip 7.

It deliberately does **not** calculate Flip 7 card maths. It only tracks:

- player names
- score entered for each round
- cumulative totals
- round history

## Run locally

```bash
python3 -m http.server 8765
```

Then open <http://127.0.0.1:8765/>.

Because this is just static HTML/CSS/JS, you can also open `index.html` directly in a browser.

## Test

```bash
node scorekeeper.test.js
```

## Deploy

Any static hosting works: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a plain web server.
