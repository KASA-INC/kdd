// Lager worker.js: en Cloudflare Worker som serverer alle filene i denne mappen.
// Kjøres av «npm run deploy» før wrangler laster opp.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, extname } from "node:path";

const skip = new Set(["node_modules", ".wrangler", "build.mjs", "worker.js", "wrangler.jsonc", "package.json", "package-lock.json", ".gitignore", "README.md"]);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".ttf": "font/ttf", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".webmanifest": "application/manifest+json" };

const files = [];
(function walk(dir) {
  for (const n of readdirSync(dir)) {
    if (skip.has(n) || n.startsWith(".")) continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (types[extname(n).toLowerCase()]) files.push(relative(".", p).split("\\").join("/"));
  }
})(".");

// .js-filer bakes inn som tekst, ellers prøver wrangler å kjøre dem som moduler.
const isJs = f => extname(f).toLowerCase() === ".js";
const imports = files.map((f, i) => isJs(f) ? `const f${i} = ${JSON.stringify(readFileSync(f, "utf8"))};` : `import f${i} from "./${f}";`).join("\n");
const table = files.map((f, i) => `  "/${f}": [f${i}, "${types[extname(f).toLowerCase()]}"],`).join("\n");

writeFileSync("worker.js", `// Generert av build.mjs – ikke rediger.
${imports}

const files = {
${table}
};

export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.hostname.startsWith("www.")) { url.hostname = url.hostname.slice(4); return Response.redirect(url, 301); }
    let path = decodeURIComponent(url.pathname);
    if (path.endsWith("/")) path += "index.html";
    let hit = files[path] || files[path + ".html"] || files[path + "/index.html"];
    let status = 200;
    if (!hit) { hit = files["/404.html"]; status = 404; }
    const html = hit[1].startsWith("text/html");
    return new Response(req.method === "HEAD" ? null : hit[0], { status, headers: {
      "content-type": hit[1],
      "cache-control": html ? "public, max-age=300" : "public, max-age=604800",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin"
    } });
  }
};
`);
console.log(`worker.js: ${files.length} filer`);
