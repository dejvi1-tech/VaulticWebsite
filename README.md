# Vaultic website

The marketing site for **Vaultic — Photo & File Vault**, served from
<https://vaulticphoto.netlify.app>. Five pages in English and five in German,
no framework, no runtime dependencies, no third-party requests of any kind.

Moving to a custom domain: see [DOMAIN-MIGRATION.md](DOMAIN-MIGRATION.md).

```
npm run build     # regenerate the HTML and site files
npm run serve     # build, then preview on http://localhost:4173
npm run assets    # regenerate the images from the app's own sources (needs Pillow + cwebp)
```

Node 18+ is all the build needs. There is nothing to `npm install`.

## How it fits together

Source lives in `src/`. The `.html` files at the root and under `de/` are
**generated** — never edit them by hand, `npm run build` overwrites them. They
are committed so the repository can be served as-is by any static host.

```
src/
  site.config.js        domain, App Store ID, support address, locales, Impressum
  content/en.js         every marketing string, English
  content/de.js         the same keys, German
  content/legal.en.js   Privacy Policy, Terms, support FAQ — English
  content/legal.de.js   the same, German
  content/index.js      locale → bundle, plus the shape check the build runs
  lib/layout.js         <head>, SEO tags, hreflang, JSON-LD, nav, footer
  lib/components.js     reusable blocks: cards, tables, steps, FAQ, device frames
  lib/icons.js          inline SVG icon set
  lib/html.js           escaping and the copy conventions (**bold**, `code`, [link](/path))
  pages/                page composition — home, privacy, terms, support, imprint
  styles/site.css       the whole stylesheet, minified and inlined at build time
  scripts/site.js       ~3.5 KB of progressive enhancement
tools/
  build-assets.py       regenerates assets/ from the app's screenshots and icon
  serve.js              local preview, resolves /privacy and /de/ the way Netlify does
```

Generated: `index.html`, `privacy.html`, `support.html`, `terms.html`,
`404.html`, the same five under `de/`, plus `sitemap.xml`, `robots.txt`,
`site.webmanifest`, `_headers` and `_redirects`. `imprint.html` joins them once
`site.impressum` is filled in. `app-ads.txt` is **not** generated — it is AdMob
configuration and is left exactly as it is.

The 404 pages carry `noindex` and are kept out of the sitemap, the redirects
and the hreflang set; Netlify serves `de/404.html` for unmatched paths under
`/de/`, so a visitor stays in their language.

## Changing things

| To change | Edit |
|---|---|
| English wording | `src/content/en.js`, `src/content/legal.en.js` |
| German wording | `src/content/de.js`, `src/content/legal.de.js` |
| Domain, App Store ID, support address, Impressum | `src/site.config.js` |
| Colours, spacing, motion | the token block at the top of `src/styles/site.css` |
| A section's structure | `src/pages/home.js` |
| Images | re-run `npm run assets` |

Then run `npm run build` and commit the source and the regenerated HTML.

### When the custom domain is connected

The production origin lives in exactly one place: `site.url` in
`src/site.config.js`. Canonical tags, hreflang, Open Graph, JSON-LD, the
sitemap and the `robots.txt` sitemap line all derive from it — verified by a
dry run that changed the value and confirmed all 10 URLs per page, all 48
sitemap URLs and `robots.txt` followed it.

[DOMAIN-MIGRATION.md](DOMAIN-MIGRATION.md) is the full runbook, including the
things outside this repo: DNS, App Store Connect (both localisations),
`VaulticLinks.swift`, AdMob's `app-ads.txt` re-crawl and Search Console. The
short version is: change `site.url`, rebuild, and **leave the Netlify subdomain
redirecting forever** — already-shipped app builds link to it.

## Languages and SEO

English lives at `/`, German at `/de/`. The two markets the site targets are
the United States and Germany, so every page carries five alternates —
`en`, `en-US`, `de`, `de-DE` and `x-default` — in the `<head>` and again in
`sitemap.xml`. That is what tells a search engine to serve the German page in
Germany instead of treating it as a duplicate of the English one.

There is **no automatic language redirect**, on purpose: it hides one version
from crawlers and strands anyone whose browser language is not what they want
to read. The nav carries a visible EN/DE switcher instead, and it links to the
same page in the other language, not to the home page.

Adding a third language is a copy of `en.js` and `legal.en.js`, translated,
plus an entry in `locales` in `src/site.config.js`. The build compares every
translation against the English bundle and refuses to write anything if a key
is missing, so a half-finished translation cannot ship `undefined` to
production.

### Impressum

German law (§5 DDG, formerly §5 TMG) requires a provider identification from
anyone offering a commercial service to people in Germany, and an App Store app
with a German listing counts.

`site.impressum` in `src/site.config.js` is empty, so no Imprint page is
generated, nothing links to one, and `npm run build` prints a reminder.
**This is identity data that cannot be guessed — placeholder text here would be
worse than nothing.**

Required before the page appears: `name`, `street`, `postalCode`, `city`,
`country`. Optional and rendered only when they hold a real value: `legalForm`,
`email` (falls back to the support address), `phone`, `contactNote`,
`register`, `vatId`, `responsible`. An empty optional field is dropped with its
heading, so an individual developer does not publish a blank "Registergericht".

Filling the required fields creates `/imprint` and `/de/imprint` and adds the
footer link to every page in both languages.

## Guards

`npm run build` refuses to write anything if:

- the App Store ID is not 9–10 digits, or does not match `appStoreUrl`
- `url` is not an https origin without a trailing slash
- an image the pages reference is missing from `assets/`
- a translation is missing a key the English bundle has
- CSS minification changed the number of custom properties or rule blocks

That last one exists because it actually happened: an apostrophe in an English
CSS comment opened a "string" in the minifier and silently deleted the entire
`:root` token block. The pages still rendered, just on fallback colours, which
is exactly the kind of bug nobody notices. See `minifyCss` in `build.js`.

## Claims

Every factual claim is traceable to the app: `README.md` ("Security model",
"Network access"), `HowThisWorksView.swift`, `PaywallContext.swift`,
`VaultConfig.swift`, and the live App Store descriptions under
`marketing/app-store/`.

The site holds itself to the same rules as `PrivacyClaimCopyTests.swift`, which
bans "zero-knowledge", "military-grade", "bank-level", "100% private",
"unhackable" and similar absolutes from the app's own copy.

Vaultic runs on **iPhone and iPad** (`TARGETED_DEVICE_FAMILY: "1,2"`). The
certified App Store copy is device-neutral — "your device" — and so is this
site, except where a device is genuinely named (a screenshot's alt text, the
Apple trademark notice, "iPhone & iPad" in the titles).

Three things the app does **not** have, and which must never appear here:

- a notes feature — the vault stores photos, videos and PDFs only
- a decoy or duress vault — the namespace exists in `KeyManager`, nothing wires it up
- automatic cloud sync — `CloudSyncService` is gated off; the user-facing
  feature is opt-in, Pro-gated, passphrase-sealed iCloud **backup**

The network section must list all five paths, including the two that run
without the user asking: purchase and entitlement checks through Apple and
RevenueCat, and advertising in the free tier.

### Screenshots

The only product images on the site are real captures of the shipping app,
taken from `.shots/product-sources/` and framed in CSS. The stylised panels
under `marketing/app-store/shots-2026-09-23/` are deliberately **not used**:
they have not been uploaded to the App Store listing, so the site must not
present them as what the app looks like. When they do go live, add them back
through `tools/build-assets.py` and the `screenshot` field in the
`MobileApplication` JSON-LD in `src/lib/layout.js`.

## Performance and privacy of the site itself

- No web fonts, no analytics, no cookies, no third-party requests — measured,
  not assumed: every page was loaded with an empty cache and every request
  recorded. The only non-`self` entries were `data:` URIs for the inline grain
  texture. The `_headers` CSP is `default-src 'none'` with everything else
  limited to `'self'`.
- What the site *cannot* avoid sending is the request itself, which the host
  receives. `site.host` names the host and the privacy policy says so; keep the
  two in step if the host ever changes.
- The stylesheet is inlined (~38 KB raw, ~7 KB gzipped), so first paint never
  waits on a stylesheet. The home page is about 18 KB gzipped in total.
- Every `<img>` carries explicit `width`/`height`; the hero image is
  `fetchpriority="high"`, everything below the fold is `loading="lazy"`.
- All animation is CSS transforms and opacity, switched off entirely under
  `prefers-reduced-motion: reduce`.
- Body text is at or above 4.5:1 contrast on every surface the site uses.
- Lab Core Web Vitals on the production build: LCP 184 ms desktop, 740 ms on a
  4x-throttled CPU over fast 3G; CLS 0 on every page.

## Adding analytics later

Set `analyticsSnippet` in `src/site.config.js` to the script tag, rebuild, and
add the vendor's origin to the CSP in `build.js`. Nothing is wired up, and
nothing ships by default.
