# Kingdomworld Welcome Page (demo)

Design demo for the Kingdomworld landing page. Static site: no build step needed to run it.

- 7 pages (`#home #map #friends #time-portal #learn #games #parents`) and a sign in screen (`#login`)
- The sign in screen is a preview only. It does not send or save anything.

## Run

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Edit

- `site.css` styles, `site.js` motion and sound
- `tools/build.js` writes `index.html`. After changing it, run `node tools/build.js`.
