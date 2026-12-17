# Judiciary study simulator

Study simulator for MP Civil Judge (MPCJ), Maharashtra Civil Judge JD & JMFC and MP ADPO prelims.

- `index.html`, `app.js`, `data.json`: the whole site (static, no build step). Open `index.html` through any static host.
- `build/`: scripts and source text used to generate `data.json` (`node build/data.js` after rebuilding `pyq.json` and `notes1.json`).

Deploy on Vercel: New Project → Import this repository → Framework preset "Other" → Deploy. No settings needed.

Progress is saved in each browser's local storage; use "Copy backup code" in My progress to move it between devices.
