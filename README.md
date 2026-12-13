# TransitWatch

**TransitRadar — Global Chokepoints Monitor**

TransitWatch is a single-page, real-time maritime traffic dashboard for the world's critical shipping chokepoints — the Strait of Malacca, Strait of Hormuz, Bab-el-Mandeb, the English Channel, the Strait of Gibraltar, Rotterdam, San Francisco Bay, and more. It plots vessels on an interactive map, classifies them by cargo type, flags "dark" (AIS-silent) activity, and surfaces a threat/risk index for each region.

It ships as a static frontend (`index.html`) backed by a tiny Cloudflare Worker (`_worker.js`) that hands out the live-feed endpoint at runtime.

## Features

- **Interactive Leaflet map** with a dark/light theme toggle (persisted to `localStorage`)
- **Region hub** — jump between predefined chokepoints, each with its own map view, threat level, and risk notes
- **Live AIS feed** via [aisstream.io](https://aisstream.io) — enter your own API key to stream real vessel positions over WebSocket, with automatic reconnect
- **Simulated feed mode** — runs entirely client-side with generated vessel traffic when no API key is configured, so the app is fully explorable out of the box
- **Vessel classification** by type (crude tanker, LNG/LPG carrier, container, bulk/general cargo, service, etc.), including dark-fleet / anomalous-activity detection
- **Search** by vessel name, IMO, or MMSI
- **Vessels / Events tabs** with filterable lists synced to the map
- **Per-region threat KPI** (baseline / moderate / elevated / critical) with supporting notes

## Project Structure

```
.
├── index.html     # Entire application: markup, styles, and client-side JS
└── _worker.js     # Cloudflare Pages Function — proxies the live feed URL via /api/config
```

## How It Works

- The frontend is a single HTML file (Leaflet for mapping, vanilla JS for state/rendering — no build step, no framework).
- On load, it calls `/api/config`, which `_worker.js` serves by returning the configured `workerUrl` (the WebSocket relay used for live AIS data).
- If you supply an `aisstream.io` API key (via the settings panel, ⚙), the app opens a WebSocket connection through that relay and renders live vessel positions.
- Without a key, the app falls back to a simulated feed so the map, filters, and UI are still fully functional.

## Deployment (Cloudflare Pages)

This project is designed to run as a [Cloudflare Pages](https://pages.cloudflare.com/) site with a Pages Function for the config endpoint.

1. Push this repo to Cloudflare Pages (or connect it via the dashboard).
2. Set the `WORKER_URL` environment variable in your Pages project settings to your WebSocket relay/proxy endpoint (defaults to `wss://hormove.emah84.workers.dev` if unset).
3. Deploy — `index.html` is served as a static asset, and `/api/config` is handled by `_worker.js`.

## Local Development

Since there's no build step, you can serve the files with any static file server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Note: `/api/config` won't resolve outside of Cloudflare Pages/Workers, so when running locally without the Worker, the app will fall back to the default `workerUrl` embedded in `_worker.js` or run in simulated-feed mode.

For a full local environment including the Worker, use [Wrangler](https://developers.cloudflare.com/workers/wrangler/):

```bash
npx wrangler pages dev .
```

## Live AIS Data

Real-time vessel tracking is powered by [aisstream.io](https://aisstream.io). To enable it:

1. Create a free account at aisstream.io and grab an API key.
2. Click the ⚙ settings icon in the app header.
3. Paste your API key and save — it's stored in your browser's `localStorage` and used to open a live WebSocket stream.

## Attribution

- Map tiles: [Esri](https://www.esri.com/) Canvas basemaps (World Light/Dark Gray Base), HERE, Garmin, FAO, NOAA, USGS
- Nautical overlay: [OpenSeaMap](https://www.openseamap.org/)
- AIS data: [aisstream.io](https://aisstream.io)
- Mapping library: [Leaflet](https://leafletjs.com/)
