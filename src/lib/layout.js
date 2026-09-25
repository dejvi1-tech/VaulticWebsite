import {
  site,
  locales,
  defaultLocale,
  localePath,
  absolute,
  hasImpressum,
} from "../site.config.js";
import { esc, map } from "./html.js";
import { icons } from "./icons.js";

/**
 * The logo is the App Store icon itself — the mark people already associate
 * with the app on their Home Screen and in search results. `assets/logo.png`
 * is that icon, squircle-masked so it sits on a dark page the way iOS renders
 * it. It is decorative next to the "Vaultic" wordmark, so it carries an empty
 * alt and the link holds the accessible name.
 */
export const wordmark = (size = 32) => `
<span class="wordmark">
  <img class="mark" src="/assets/logo.png" alt="" width="${size}" height="${size}"
       style="--mark-size:${size}px" decoding="async">
  <span class="wordmark__text">Vaultic</span>
</span>`;

/* ── Structured data ───────────────────────────────────────────────────────── */

const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  )}</script>`;

const organisation = {
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: "Vaultic",
  url: `${site.url}/`,
  logo: absolute("/assets/icon-512.png"),
  email: site.supportEmail,
};

const website = (locale) => ({
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: `${site.url}/`,
  name: "Vaultic",
  inLanguage: locale.hreflang,
  publisher: { "@id": `${site.url}/#organization` },
});

/**
 * The app itself. `offers` states price 0 because the download is free; the
 * paid tiers are in-app purchases, which Schema.org has no honest field for.
 * No `aggregateRating` — inventing review counts would be fabrication, and no
 * `screenshot` until the App Store panels are actually live on the listing.
 */
const application = (locale, copy) => ({
  "@type": "MobileApplication",
  "@id": `${site.url}/#app`,
  name: "Vaultic – Photo & File Vault",
  alternateName: "Vaultic",
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Privacy & Security",
  operatingSystem: "iOS, iPadOS",
  url: absolute(localePath(locale, "/")),
  downloadUrl: site.appStoreUrl,
  installUrl: site.appStoreUrl,
  image: absolute("/assets/icon-512.png"),
  inLanguage: locale.hreflang,
  description: copy.meta.home.description,
  featureList: copy.features.items.map((item) => item.title),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    category: "free",
    url: site.appStoreUrl,
  },
  publisher: { "@id": `${site.url}/#organization` },
});

const faqPage = (faqs, locale) => ({
  "@type": "FAQPage",
  inLanguage: locale.hreflang,
  mainEntity: faqs.map((entry) => ({
    "@type": "Question",
    name: entry.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.a
        .map((p) => p.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/[*`]/g, ""))
        .join(" "),
    },
  })),
});

const breadcrumb = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

/* ── Navigation & footer ───────────────────────────────────────────────────── */

const navItems = (locale, copy) => {
  const home = localePath(locale, "/");
  const root = home === "/" ? "" : home;
  return [
    { label: copy.ui.nav.features, href: `${root}/#features` },
    { label: copy.ui.nav.security, href: `${root}/#security` },
    { label: copy.ui.nav.pricing, href: `${root}/#pricing` },
    { label: copy.ui.nav.faq, href: `${root}/#faq` },
    { label: copy.ui.nav.support, href: localePath(locale, "/support") },
  ];
};

/**
 * A visible switcher, not a redirect. Automatic language redirects hide the
 * other version from crawlers and strand anyone whose browser language does
 * not match what they want to read.
 */
const languageSwitcher = (locale, page, copy) => {
  if (locales.length < 2) return "";
  return `
<div class="lang" role="group" aria-label="${esc(copy.ui.nav.language)}">
  ${map(locales, (other) => {
    const href = localePath(other, page.route);
    const current = other.code === locale.code;
    /* The accessible name is the language's own name; the two visible letters
       are decorative so a screen reader doesn't read "Deutsch DE". */
    return `<a href="${href}" hreflang="${other.htmlLang}" lang="${other.htmlLang}" aria-label="${esc(
      other.label
    )}"${current ? ' aria-current="true"' : ""}><span aria-hidden="true">${
      other.short
    }</span></a>`;
  })}
</div>`;
};

const header = (locale, page, copy) => `
<a class="skip-link" href="#main">${esc(copy.ui.skip)}</a>
<header class="nav" data-nav>
  <div class="nav__inner">
    <a class="nav__brand" href="${localePath(locale, "/")}" aria-label="Vaultic">${wordmark(32)}</a>

    <nav class="nav__links" aria-label="${esc(copy.ui.nav.primary)}">
      ${map(navItems(locale, copy), (item) => `<a href="${item.href}">${esc(item.label)}</a>`)}
    </nav>

    <div class="nav__actions">
      ${languageSwitcher(locale, page, copy)}
      <a class="btn btn--sm btn--primary" href="${site.appStoreUrl}" data-appstore-link
         data-cta="nav">${icons.apple}<span>${esc(copy.ui.nav.download)}</span></a>
      <button class="nav__toggle" type="button" aria-expanded="false"
              aria-controls="nav-menu" aria-label="${esc(copy.ui.nav.menu)}" data-nav-toggle>
        <span></span><span></span>
      </button>
    </div>
  </div>

  <div class="nav__menu" id="nav-menu" hidden data-nav-menu>
    <nav aria-label="${esc(copy.ui.nav.menu)}">
      ${map(navItems(locale, copy), (item) => `<a href="${item.href}">${esc(item.label)}</a>`)}
      <a href="${localePath(locale, "/privacy")}">${esc(copy.ui.footer.privacy)}</a>
    </nav>
    <a class="btn btn--primary btn--block" href="${site.appStoreUrl}" data-appstore-link
       data-cta="nav-mobile">${icons.apple}<span>${esc(copy.hero.primaryCta)}</span></a>
  </div>
</header>`;

const footer = (locale, copy) => {
  const home = localePath(locale, "/");
  const root = home === "/" ? "" : home;

  const columns = [
    {
      title: copy.ui.footer.product,
      links: [
        { label: copy.ui.nav.features, href: `${root}/#features` },
        { label: copy.ui.nav.security, href: `${root}/#security` },
        { label: copy.ui.nav.pricing, href: `${root}/#pricing` },
      ],
    },
    {
      title: copy.ui.footer.help,
      links: [
        { label: copy.ui.footer.support, href: localePath(locale, "/support") },
        { label: copy.ui.footer.contact, href: `mailto:${site.supportEmail}` },
        { label: copy.ui.footer.appStore, href: site.appStoreUrl },
      ],
    },
    {
      title: copy.ui.footer.legal,
      links: [
        { label: copy.ui.footer.privacy, href: localePath(locale, "/privacy") },
        { label: copy.ui.footer.terms, href: localePath(locale, "/terms") },
        ...(hasImpressum()
          ? [{ label: copy.ui.footer.imprint, href: localePath(locale, "/imprint") }]
          : []),
      ],
    },
  ];

  return `
<footer class="footer">
  <div class="shell footer__inner">
    <div class="footer__brand">
      <a href="${localePath(locale, "/")}" aria-label="Vaultic">${wordmark(30)}</a>
      <p class="footer__blurb">${esc(copy.ui.footer.blurb)}</p>
      <a class="btn btn--sm btn--ghost" href="${site.appStoreUrl}" data-appstore-link
         data-cta="footer">${icons.apple}<span>${esc(copy.hero.primaryCta)}</span></a>
    </div>

    <div class="footer__cols">
      ${map(
        columns,
        (column) => `
      <div class="footer__col">
        <h2 class="footer__title">${esc(column.title)}</h2>
        <ul>
          ${map(
            column.links,
            (link) =>
              `<li><a href="${link.href}"${
                link.href.startsWith("http") ? ' rel="noopener"' : ""
              }>${esc(link.label)}</a></li>`
          )}
        </ul>
      </div>`
      )}
    </div>
  </div>

  <div class="shell footer__legal">
    <p>© ${site.copyrightYear} Vaultic. ${esc(copy.ui.footer.rights)}</p>
    <p class="footer__note">${esc(copy.ui.footer.disclaimer)}</p>
  </div>
</footer>`;
};

/* ── Document shell ────────────────────────────────────────────────────────── */

/**
 * @param {object} page
 * @param {string} page.route     locale-independent route, e.g. "/privacy"
 * @param {string} page.path      resolved site-relative path for this locale
 * @param {object} page.locale    entry from `locales`
 * @param {object} page.copy      the locale's content bundle
 */
export const document = (page) => {
  const { locale, copy } = page;
  const canonical = absolute(page.path);
  const ogImage = absolute("/assets/og.png");

  const graph = [organisation, website(locale)];
  if (page.route === "/") graph.push(application(locale, copy));
  if (page.faqs?.length) graph.push(faqPage(page.faqs, locale));
  if (page.trail?.length) graph.push(breadcrumb(page.trail));

  /* One alternate per hreflang tag per locale, plus x-default on the root
     language. Search engines use these to serve the right version in the
     right market, which is the whole point of shipping German. */
  const alternates = page.noindex
    ? ""
    : locales
    .flatMap((other) =>
      other.hreflang.map(
        (tag) =>
          `<link rel="alternate" hreflang="${tag}" href="${absolute(
            localePath(other, page.route)
          )}">`
      )
    )
        .concat(
          `<link rel="alternate" hreflang="x-default" href="${absolute(
            localePath(defaultLocale, page.route)
          )}">`
        )
        .join("\n");

  const ogAlternates = locales
    .filter((other) => other.code !== locale.code)
    .map((other) => `<meta property="og:locale:alternate" content="${other.ogLocale}">`)
    .join("\n");

  return `<!doctype html>
<html lang="${locale.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${
  page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"
}">
<meta name="theme-color" content="#05070d">
<meta name="color-scheme" content="dark">
<meta name="apple-itunes-app" content="app-id=${site.appStoreId}">
${alternates}

<meta property="og:type" content="website">
<meta property="og:site_name" content="Vaultic">
<meta property="og:locale" content="${locale.ogLocale}">
${ogAlternates}
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Vaultic — ${esc(copy.hero.eyebrow)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImage}">

<link rel="icon" href="/assets/favicon-32.png" sizes="32x32">
<link rel="icon" href="/assets/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="manifest" href="/site.webmanifest">

<style>${page.css}</style>
${map(graph, (node) => jsonLd({ "@context": "https://schema.org", ...node }))}
${site.analyticsSnippet}
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ""}>
<script>var d=document.documentElement;d.classList.add('js');window.__reveal=setTimeout(function(){d.classList.remove('js')},2200);</script>
${header(locale, page, copy)}
<main id="main">
${page.body}
</main>
${footer(locale, copy)}
<script src="/assets/site.js" defer></script>
</body>
</html>`;
};
