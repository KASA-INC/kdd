# Dalen IF (idrettdesign.no)

Nettstedet for Dalen IF – Dalen Identitetsforening – er ren HTML og CSS i denne mappen. Fargene er blå #0050FE, rød #FE2851, krem #FFF1EF og ren sort. Logoene er vektorisert fra Kristians skisser: `assets/logo.svg` og `assets/favicon.svg` er skjoldet (blått med krem), `assets/vimpel.svg` er den røde vimpelen. Det publiseres som en Cloudflare Worker som heter `idrettdesign`.

## Publisere

```bash
cd idrettdesign
npm install
npx wrangler login
npm run deploy
```

`npm run deploy` kjører `build.mjs`, som lager `worker.js` med alle filene i mappen, og laster den opp med wrangler. Nye bilder, fonter og sider blir med automatisk.

- Forhåndsvisning lokalt: `npm run dev`
- Adresser: https://idrettdesign.no (www sendes videre hit) og https://idrettdesign.kasaplakater.workers.dev
- Domenene er koblet til workeren under Workers → idrettdesign → Settings → Domains & Routes.

## SEO

- Tittel, beskrivelse, canonical, delingsbilde (`assets/deling.jpg`, 1200 × 630) og strukturert data (ProfessionalService og FAQPage) ligger i `<head>` i `index.html`.
- Tjenester, spørsmål og andre lister står som vanlig HTML, så søkemotorer leser dem uten JavaScript.
- `robots.txt` peker på `sitemap.xml`. Oppdater `lastmod` i sitemap når innholdet endres.
- Fontene er WOFF2. `favicon.ico` og `apple-touch-icon.png` ligger i roten.
