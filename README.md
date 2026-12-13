# M/S PARAS STONES — Showroom Website

Official web application for **M/S PARAS STONES**, specializing in **Marble, Granite, Tiles and UPVC Doors & Windows**.

## Key Features
- Complete **M/S PARAS STONES** branding with custom SVG logo and icon set inspired by the showroom signage.
- Dedicated sections and pages for **Italian & Indian Marble**, **Premium Granite**, **Floor / Wall / Bathroom / Kitchen / Decorative Tiles**, **UPVC Doors & Windows**, **Why Choose Us**, **Showroom & Interior Gallery**, and **Contact & Location**.
- Clickable `tel:` contact links for **9835164152** and **9709241020**, configurable **WhatsApp** enquiry links, interactive enquiry form, and an editable Google Maps location placeholder.
- Centralized configuration in `src/config/businessInfo.js` and catalog data in `src/data/catalogData.js`.

## Running Locally
Because this repository uses `react-scripts` `4.0.3`, include the OpenSSL legacy provider flag when running on Node.js 17+:

```powershell
$env:NODE_OPTIONS="--openssl-legacy-provider"; npm start
```

## Build & Test
```powershell
$env:NODE_OPTIONS="--openssl-legacy-provider"; npm run build
npm test -- --watchAll=false
```
