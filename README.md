# Krishi Bazaar - Market Price Tracker (India)

A fast, static website to track Indian market prices for crops (mandis) and farming tools/equipment. Includes filtering, sorting, search, trend chart, and offline support.

## Features
- Crops: filter by crop, state, market, variety; date range; search; sort
- Tools: filter by category; search; sort by price or updated date
- Chart: average modal price over time (for current crop filters)
- PWA: installable, works offline via service worker cache

## Tech Stack
- Pure HTML/CSS/JS (no build step)
- Chart.js via CDN
- JSON datasets under `data/`

## Local Usage
Serve statically (service workers require HTTP). For example:

```bash
npx serve -s .
# or
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Data
- `data/crops.json`: sample Agmarknet-like rows: date, crop, variety, state, district, market, min, modal, max, unit.
- `data/tools.json`: simple tools/equipment list: category, name, brandModel, price, unit, updated, notes.

Replace with your own data or wire to an API. The app expects these fields but extra fields are ignored.

## Deployment
- Any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, S3+CloudFront.
- Ensure root path `/` is preserved for service worker and manifest.

## License
MIT. Data is sample/indicative only; verify locally before trade decisions.