# IF Dalen (idrettdesign.no)

Nettstedet for IF Dalen – Identitetsforeningen Dalen – er ren HTML og CSS i denne mappen. Logoen i `assets/logo.svg` (krem, for mørk meny) og `assets/favicon.svg` (navy, krem i mørkt tema) er midlertidig, laget i én farge fra Kristians skisse: bytt ut filene med den ferdige logoen. Det publiseres som en Cloudflare Worker som heter `idrettdesign`.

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
