#!/usr/bin/env node
/**
 * Vaultic site build — zero dependencies, Node's standard library only.
 *
 *     npm run build      # writes the HTML, robots.txt, sitemap.xml, assets/site.js
 *     npm run serve      # the same, then a local preview on :4173
 *
 * Pages are composed from `src/` and emitted once per locale: English at the
 * root, every other language under its own directory (German at `/de/`). The
 * generated `.html` files are committed so the site can also be served straight
 * from the repository with no build step. Never hand-edit a generated file —
 * `npm run build` overwrites it.
 *
 * The stylesheet is minified and inlined into every page. At ~7 KB gzipped
 * that costs less than the round trip it removes, and it means the first paint
 * never waits on a stylesheet request.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  site,
  locales,
  defaultLocale,
  localePath,
  absolute,
  hasImpressum,
} from "./src/site.config.js";
import { content, compareShapes } from "./src/content/index.js";
import { document as shell } from "./src/lib/layout.js";
import { page as homePage } from "./src/pages/home.js";
import {
  privacyPage,
  termsPage,
  supportPage,
  imprintPage,
  notFoundPage,
} from "./src/pages/legal.js";

const root = dirname(fileURLToPath(import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");

const write = (path, contents) => {
  const target = join(root, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, contents);
  const kb = (Buffer.byteLength(contents) / 1024).toFixed(1);
  console.log(`  ${path.padEnd(26)} ${kb.padStart(7)} KB`);
};

const fail = (heading, problems) => {
  console.error(`\n${heading}\n` + problems.map((p) => `  · ${p}`).join("\n") + "\n");
  process.exit(1);
};

/* ── Minifiers ─────────────────────────────────────────────────────────────── */

/**
 * CSS minifier.
 *
 * Single pass, because the two cheap approaches both corrupt this stylesheet:
 * stripping comments with a regex first eats the `'` inside an inline SVG data
 * URI, and parking strings first lets an apostrophe in an English comment —
 * "the app's own lock screen" — open a string that swallows every token
 * definition up to the next quote in the file. That second one silently
 * deleted the whole `:root` block once, and the page still rendered, just on
 * fallback colours. Hence the scanner, and hence `checkCss()` below.
 */
const minifyCss = (css) => {
  const parts = [];
  let code = "";

  for (let i = 0; i < css.length; ) {
    const char = css[i];

    if (char === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? css.length : end + 2;
      code += " "; // a comment separates tokens; whitespace collapse tidies it
      continue;
    }

    if (char === '"' || char === "'") {
      let end = i + 1;
      while (end < css.length && css[end] !== char) end += css[end] === "\\" ? 2 : 1;
      parts.push({ code });
      parts.push({ string: css.slice(i, end + 1) });
      code = "";
      i = end + 1;
      continue;
    }

    code += char;
    i += 1;
  }
  parts.push({ code });

  return parts
    .map((part) =>
      "string" in part
        ? part.string
        : part.code
            .replace(/\s+/g, " ")
            .replace(/\s*([{}:;,>])\s*/g, "$1")
            .replace(/;}/g, "}")
    )
    .join("")
    .trim();
};

/** Conservative JS minifier: whole-line comments and indentation only. */
const minifyJs = (js) =>
  js
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("//"))
    .join("\n");

/* ── Guards ────────────────────────────────────────────────────────────────── */

/**
 * Minification must never drop a declaration. Counting custom properties and
 * rule braces before and after catches the silent-corruption class of bug
 * without needing a CSS parser.
 */
const checkCss = (source, minified) => {
  const count = (text, pattern) => (text.match(pattern) || []).length;
  const bare = source.replace(/\/\*[\s\S]*?\*\//g, "");
  const problems = [];

  const sourceVars = count(bare, /--[a-z0-9-]+\s*:/g);
  const minVars = count(minified, /--[a-z0-9-]+:/g);
  if (sourceVars !== minVars)
    problems.push(`custom properties: ${sourceVars} in source, ${minVars} after minifying`);

  const sourceBraces = count(bare, /\{/g);
  const minBraces = count(minified, /\{/g);
  if (sourceBraces !== minBraces)
    problems.push(`rule blocks: ${sourceBraces} in source, ${minBraces} after minifying`);

  for (const token of ["--bg:", "--text:", "--surface:", "--line:", "--brand:"]) {
    if (!minified.includes(token)) problems.push(`token lost: ${token}`);
  }

  if (problems.length) fail("Stylesheet minification changed the CSS:", problems);
};

/**
 * A wrong App Store ID or origin would ship dead download buttons and wrong
 * canonical URLs to every page at once, so both are checked before anything
 * is written rather than discovered in production. A translation that has
 * drifted out of shape would render `undefined` into the German pages, so the
 * bundles are compared too.
 */
const validate = () => {
  const problems = [];

  if (!/^\d{9,10}$/.test(site.appStoreId))
    problems.push(`appStoreId must be 9-10 digits, got "${site.appStoreId}"`);
  if (!site.appStoreUrl.endsWith(site.appStoreId))
    problems.push("appStoreUrl does not match appStoreId");
  if (!/^https:\/\/[^/]+$/.test(site.url))
    problems.push(`url must be an https origin with no trailing slash, got "${site.url}"`);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(site.supportEmail))
    problems.push(`supportEmail is not an address: "${site.supportEmail}"`);

  for (const asset of [
    "assets/og.png",
    "assets/logo.png",
    "assets/icon-512.png",
    "assets/icon-180.png",
    "assets/favicon-32.png",
    "assets/device/lock.webp",
    "assets/device/browser.webp",
  ]) {
    if (!existsSync(join(root, asset)))
      problems.push(`missing asset: ${asset} — run "npm run assets"`);
  }

  for (const locale of locales) {
    if (!content[locale.code]) problems.push(`no content bundle for locale "${locale.code}"`);
    if (!site.legalUpdated[locale.code])
      problems.push(`site.legalUpdated has no entry for "${locale.code}"`);
  }

  const drift = compareShapes(defaultLocale.code);
  if (drift.length)
    problems.push(
      `translations missing keys present in ${defaultLocale.code}: ${drift
        .slice(0, 6)
        .join(", ")}${drift.length > 6 ? ` (+${drift.length - 6} more)` : ""}`
    );

  if (problems.length) fail("Build stopped:", problems);
};

/* ── Site files ────────────────────────────────────────────────────────────── */

const today = new Date().toISOString().slice(0, 10);

/**
 * Every URL lists every language version of itself. This is what tells a
 * search engine to serve the German page in Germany and the English one in the
 * US, rather than picking one and treating the other as a duplicate.
 */
const sitemap = (routes) => {
  const alternates = (route) =>
    locales
      .flatMap((other) =>
        other.hreflang.map(
          (tag) =>
            `    <xhtml:link rel="alternate" hreflang="${tag}" href="${absolute(
              localePath(other, route)
            )}"/>`
        )
      )
      .concat(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(
          localePath(defaultLocale, route)
        )}"/>`
      )
      .join("\n");

  const entries = routes.flatMap((route) =>
    locales.map(
      (locale) => `  <url>
    <loc>${absolute(localePath(locale, route))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${route === "/" ? "1.0" : "0.7"}</priority>
${alternates(route)}
  </url>`
    )
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
};

const robots = () => `# ${site.name} — ${site.url}
User-agent: *
Allow: /

# A handful of static pages per language. No query strings, no crawl traps.
Sitemap: ${absolute("/sitemap.xml")}
`;

const manifest = () =>
  JSON.stringify(
    {
      name: "Vaultic — Private Photo Vault",
      short_name: "Vaultic",
      description: content[defaultLocale.code].meta.home.description,
      start_url: "/",
      display: "browser",
      background_color: "#05070d",
      theme_color: "#05070d",
      icons: [
        { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2
  );

/**
 * Netlify reads these; other static hosts ignore them harmlessly.
 *
 * The CSP is deliberately tight: this site loads no third-party script, font,
 * stylesheet or frame, so everything except our own origin can be refused. If
 * an analytics snippet is ever added, its origin has to be added here too —
 * which is the point.
 */
const headers = () => `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; manifest-src 'self'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`;

/**
 * The App Store listing and the app both link to the extensionless paths, so
 * the `.html` forms redirect to them rather than competing for the same
 * content. Deliberately no language redirect: an automatic one hides the other
 * version from crawlers and strands anyone whose browser language is not what
 * they want to read. The visible switcher in the nav does the job instead.
 */
const redirects = (pages) =>
  "# The App Store listing and the app link to the extensionless paths.\n" +
  "/index.html".padEnd(26) +
  "/          301!\n" +
  pages
    .filter(
      (page) =>
        !page.noindex &&
        outputFile(page).endsWith(".html") &&
        !outputFile(page).endsWith("index.html")
    )
    .map((page) => `${page.path}.html`.padEnd(26) + `${page.path}   301!`)
    .join("\n") +
  "\n\n" +
  /* Netlify only falls back to the root 404.html by itself. Each other
     locale's 404 needs a rule; without `!` it applies only when no file
     matches, so real pages under /de/ are unaffected. */
  "# Unmatched paths under a locale get that locale's 404.\n" +
  pages
    .filter((page) => page.noindex && page.path !== "/404")
    .map((page) => `/${page.path.split("/")[1]}/*`.padEnd(26) + `/${outputFile(page)}   404`)
    .join("\n") +
  "\n";

/**
 * Where a page is written.
 *
 * A locale's home page becomes `de/index.html`, not `de.html`, so that `/de/`
 * — the URL its own canonical tag states — resolves on every static host.
 */
const outputFile = (page) => {
  if (page.path === "/") return "index.html";
  const isLocaleRoot = locales.some((l) => l.dir && page.path === `/${l.dir}`);
  return isLocaleRoot ? `${page.path.slice(1)}/index.html` : `${page.path.slice(1)}.html`;
};

/* ── Build ─────────────────────────────────────────────────────────────────── */

const build = () => {
  validate();

  console.log("\nVaultic site build\n");

  const cssSource = read("src/styles/site.css");
  const css = minifyCss(cssSource);
  checkCss(cssSource, css);

  const js = minifyJs(read("src/scripts/site.js"));
  for (const token of ["IntersectionObserver", "data-nav-toggle", "__reveal"]) {
    if (!js.includes(token)) fail("Script minification dropped a symbol:", [token]);
  }

  console.log(`  stylesheet inlined at ${(Buffer.byteLength(css) / 1024).toFixed(1)} KB`);
  console.log(`  locales: ${locales.map((l) => l.code).join(", ")}\n`);

  const builders = [
    homePage,
    privacyPage,
    supportPage,
    termsPage,
    imprintPage,
    notFoundPage,
  ];
  const pages = [];

  for (const locale of locales) {
    const copy = content[locale.code];
    for (const builder of builders) {
      const page = builder({ locale, copy });
      if (page) pages.push(page);
    }
  }

  for (const page of pages) {
    write(outputFile(page), shell({ ...page, css }));
  }

  // `noindex` pages (currently just 404) stay out of the sitemap.
  const routes = [...new Set(pages.filter((page) => !page.noindex).map((p) => p.route))];

  write("assets/site.js", js);
  write("sitemap.xml", sitemap(routes));
  write("robots.txt", robots());
  write("site.webmanifest", manifest());
  write("_headers", headers());
  write("_redirects", redirects(pages));

  // Superseded by the generated output; removed so nothing stale ships.
  for (const stale of ["style.css", "assets/config.js"]) {
    const path = join(root, stale);
    if (existsSync(path)) {
      rmSync(path);
      console.log(`  removed ${stale}`);
    }
  }

  if (!hasImpressum()) {
    console.log(
      "\n  Note: site.impressum is empty, so no Imprint page was generated and\n" +
        "  nothing links to one. German law (§5 DDG) requires a provider\n" +
        "  identification for a commercial offering aimed at Germany. Fill in\n" +
        "  site.impressum in src/site.config.js and rebuild."
    );
  }

  console.log("\nDone.\n");
};

build();
