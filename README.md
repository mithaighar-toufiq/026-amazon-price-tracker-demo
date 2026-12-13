# #026 Amazon Price Tracker Demo — Intermediate

A price-tracking **DEMO** with sample products and invented prices. It does not connect to Amazon, scrape any website, or send real alerts, and it is not affiliated with Amazon.

## Features
- 6 sample products, each with a generated 30-day price history; cards show current demo price, % change vs 30 days ago, and target status.
- Detail view: current / lowest / highest / 30-day change stats and a canvas price-history chart with a dashed target line and a text summary.
- Target-price alerts (simulated): set a target per product; when a simulated price check brings the price to/below target, an alert entry is logged on the page — nothing is emailed or sent anywhere.
- "Simulate 1 day price check" advances every price by a small random walk (slight downward drift) and re-checks alerts; day counter shown.
- Add your own demo product (name, starting price, optional target) with validation; stop tracking; reset demo data; empty state when nothing is tracked.
- Everything persists in `localStorage`.

## How to run
Open `index.html` in any browser (works from `file://`). No server, account, or internet needed.

## Tech
One self-contained HTML file: inline CSS, vanilla JavaScript, canvas chart, inline SVG logo, `localStorage` only. No CDN, external assets, APIs, scraping, or network calls.

## Honest limits
- Prices are invented and move by random walk — they say nothing about real product prices anywhere.
- Alerts exist only as entries on this page; there is no email/push delivery.
- A real tracker would need a lawful data source and a server; this demo intentionally has neither.

Built by MITHAIGHAR TOUFIQ
