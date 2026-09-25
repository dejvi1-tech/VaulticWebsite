#!/usr/bin/env node
/**
 * Local preview server — `npm run serve`, then http://localhost:4173.
 *
 * Resolves extensionless paths (`/privacy` → `privacy.html`) and directory
 * roots (`/de/` → `de/index.html`) the same way Netlify and GitHub Pages do,
 * so local previews match production.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "../..");
const port = Number(process.env.PORT) || 4173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

const exists = async (path) => {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
};

const resolve = async (urlPath) => {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  const bare = clean.replace(/\/$/, "").slice(1);
  const candidates =
    clean === "/"
      ? ["index.html"]
      : [bare, `${bare}.html`, `${bare}/index.html`];

  for (const candidate of candidates) {
    const path = join(root, candidate);
    if (path.startsWith(root) && (await exists(path))) return path;
  }
  return null;
};

createServer(async (request, response) => {
  const path = await resolve(request.url || "/");

  if (!path) {
    response.writeHead(404, { "content-type": "text/plain" });
    response.end("404");
    return;
  }

  response.writeHead(200, {
    "content-type": TYPES[extname(path)] || "application/octet-stream",
    "cache-control": "no-store",
  });
  response.end(await readFile(path));
}).listen(port, () => {
  console.log(`\n  Vaultic preview → http://localhost:${port}\n`);
});
