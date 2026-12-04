# SF QR Code Generator

City staff make QR codes with the City seal in the middle. They paste a web address, pick a size (256, 512, or 1024 pixels), and download a PNG image.

This is a City Prod app. See `APP-FACTSHEET.md` for the owner, data inventory, and launch steps.

## How it works

- Static page served by a small Node server (`server.js`). One container, no database, no login, no cookies.
- The QR code is made in the browser. The web address a person types is never sent, saved, or logged. The page says so.
- Error correction is fixed at level H so the seal never makes the code unreadable. Tests decode the downloaded PNG to confirm this.
- The seal files in `public/assets/` are the official SVGs from the `frontend-design` skill, unchanged.
- The only outside requests are fonts from Google Fonts, loaded by `et-theme.css`.
- The server answers only `GET` and `HEAD`, plus `/health-check`, and sends the security headers on every response.

## Run it

```shell
npm ci
npm run build   # bundles src/ into public/app.js
npm start       # http://localhost:8080 (set PORT to change)
npm test        # builds, then runs the unit tests
npm run test:e2e # real-browser tests; needs Google Chrome installed
```

## Deploy

Deployment goes through Digital Services on Cloud Run. Build the `Dockerfile` and deploy only after Digital Services grants access. Max instances, service account, labels, and region are set by the City pipeline.
