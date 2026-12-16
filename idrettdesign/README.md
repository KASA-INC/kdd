# idrettdesign.no

Nettstedet er ren HTML og CSS i denne mappen. Det publiseres som en Cloudflare Worker som heter `idrettdesign`.

## Publisere

```bash
cd idrettdesign
npm install
npx wrangler login
npm run deploy
```

`npm run deploy` kjører `build.mjs`, som lager `worker.js` med alle filene i mappen, og laster den opp med wrangler. Nye bilder, fonter og sider blir med automatisk.

- Forhåndsvisning lokalt: `npm run dev`
- Adresse nå: https://idrettdesign.kasaplakater.workers.dev
- For at idrettdesign.no skal fungere, må domenet legges til i Cloudflare-kontoen. Koble det deretter til workeren under Workers → idrettdesign → Settings → Domains & Routes.
