import { site, localePath, hasImpressum, impressumEmail } from "../site.config.js";
import { join, map, esc } from "../lib/html.js";
import {
  pageHero,
  prose,
  tableOfContents,
  faqList,
  contactCard,
  appStoreButton,
} from "../lib/components.js";

/** Privacy Policy and Terms share one layout: hero, sticky contents, prose. */
const legalPage = ({ locale, copy, doc, route, meta }) => ({
  route,
  path: localePath(locale, route),
  locale,
  copy,
  title: meta.title,
  description: meta.description,
  trail: [
    { name: "Vaultic", path: localePath(locale, "/") },
    { name: doc.title, path: localePath(locale, route) },
  ],
  bodyClass: "legal",
  body: join(
    pageHero({
      eyebrow: doc.eyebrow,
      title: doc.title,
      lead: doc.lead,
      meta: `${copy.ui.lastUpdated}: ${route === "/privacy" ? (locale.code === "de" ? "Dezember 2026" : "December 2026") : site.legalUpdated[locale.code]}`,
    }),
    `<div class="shell doc">
       ${tableOfContents(doc.blocks, copy.ui.onThisPage)}
       ${prose(doc.blocks)}
     </div>`
  ),
});

export const privacyPage = ({ locale, copy }) =>
  legalPage({
    locale,
    copy,
    doc: copy.legal.privacy,
    route: "/privacy",
    meta: copy.meta.privacy,
  });

export const termsPage = ({ locale, copy }) =>
  legalPage({
    locale,
    copy,
    doc: copy.legal.terms,
    route: "/terms",
    meta: copy.meta.terms,
  });

/* ── Support ───────────────────────────────────────────────────────────────── */

export const supportPage = ({ locale, copy }) => {
  const doc = copy.legal.support;
  return {
    route: "/support",
    path: localePath(locale, "/support"),
    locale,
    copy,
    title: copy.meta.support.title,
    description: copy.meta.support.description,
    faqs: doc.groups.flatMap((group) => group.items),
    trail: [
      { name: "Vaultic", path: localePath(locale, "/") },
      { name: doc.title, path: localePath(locale, "/support") },
    ],
    bodyClass: "support",
    body: join(
      pageHero({ eyebrow: doc.eyebrow, title: doc.title, lead: doc.lead }),
      `<section class="sec">
        <div class="shell">
          <div class="support-faq">
            ${map(
              doc.groups,
              (group) => `
            <div class="support-group">
              <h2 class="support-group__title">${esc(group.title)}</h2>
              ${faqList(group.items, { open: -1 })}
            </div>`
            )}
          </div>
          ${contactCard(doc.contact)}
          <div class="plans__cta" data-reveal>
            ${appStoreButton({ label: doc.cta, place: "support" })}
          </div>
        </div>
      </section>`
    ),
  };
};

/* ── Imprint (Germany) ─────────────────────────────────────────────────────── */

/**
 * §5 DDG requires a provider identification from anyone offering a commercial
 * service to people in Germany, which a paid App Store app with a German
 * listing is.
 *
 * The page is generated only once every required field in `site.impressum` has
 * a real value — see the note in `src/site.config.js`. Optional fields are
 * dropped entirely when empty rather than rendered blank, so an individual
 * developer does not publish an empty "Registergericht" heading. Nothing here
 * invents a value.
 */
export const imprintPage = ({ locale, copy }) => {
  if (!hasImpressum()) return null;

  const i = site.impressum;
  const de = locale.code === "de";
  const value = (text) => (text || "").trim();
  const t = (german, english) => (de ? german : english);

  /** A block, dropped entirely if every line in it is empty. */
  const block = (id, heading, lines) => {
    const kept = lines.map(value).filter(Boolean);
    return kept.length ? [{ id, h2: heading, p: kept }] : [];
  };

  const address = [
    value(i.name) + (value(i.legalForm) ? ` (${value(i.legalForm)})` : ""),
    value(i.street),
    [value(i.postalCode), value(i.city)].filter(Boolean).join(" "),
    value(i.country),
  ];

  const contact = [
    `[${impressumEmail()}](mailto:${impressumEmail()})`,
    value(i.phone) ? `${t("Telefon", "Phone")}: ${value(i.phone)}` : "",
    value(i.contactNote),
  ];

  const blocks = [
    ...block(
      "provider",
      t("Angaben gemäß §5 DDG", "Provider identification (§5 DDG)"),
      address
    ),
    ...block("contact", t("Kontakt", "Contact"), contact),
    ...block(
      "register",
      t("Registereintrag", "Register entry"),
      [value(i.register)]
    ),
    ...block(
      "vat",
      t(
        "Umsatzsteuer-Identifikationsnummer",
        "VAT identification number"
      ),
      [
        value(i.vatId)
          ? `${value(i.vatId)} — ${t(
              "gemäß §27a Umsatzsteuergesetz",
              "issued under §27a of the German VAT Act"
            )}`
          : "",
      ]
    ),
    ...block(
      "responsible",
      t("Verantwortlich für den Inhalt", "Responsible for content"),
      [value(i.responsible) || address.filter(Boolean).join(", ")]
    ),
    {
      id: "dispute",
      h2: t("Streitschlichtung", "Dispute resolution"),
      p: [
        t(
          "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
          "We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board."
        ),
      ],
    },
  ];

  return {
    route: "/imprint",
    path: localePath(locale, "/imprint"),
    locale,
    copy,
    title: copy.meta.imprint.title,
    description: copy.meta.imprint.description,
    bodyClass: "legal",
    body: join(
      pageHero({
        eyebrow: copy.ui.footer.legal,
        title: t("Impressum", "Imprint"),
      }),
      `<div class="shell doc doc--narrow">${prose(blocks)}</div>`
    ),
  };
};

/* ── 404 ───────────────────────────────────────────────────────────────────── */

/**
 * Netlify serves `404.html` for any unmatched path, and `de/404.html` for
 * unmatched paths under `/de/`, so the visitor stays in their language.
 *
 * It carries `noindex`: a soft 404 that search engines index is worse than no
 * page at all. It is also kept out of the sitemap and out of the hreflang set.
 */
export const notFoundPage = ({ locale, copy }) => {
  const doc = copy.notFound;
  return {
    route: "/404",
    path: localePath(locale, "/404"),
    locale,
    copy,
    title: copy.meta.notFound.title,
    description: copy.meta.notFound.description,
    noindex: true,
    bodyClass: "legal",
    body: join(
      `<section class="phero phero--404">
        <div class="shell phero__inner">
          <p class="eyebrow">${esc(doc.code)}</p>
          <h1 class="phero__title">${esc(doc.title)}</h1>
          <p class="phero__lead">${esc(doc.lead)}</p>
          <ul class="notfound" role="list">
            ${map(
              doc.links,
              (link) =>
                `<li><a href="${localePath(locale, link.route)}">${esc(link.label)}</a></li>`
            )}
          </ul>
        </div>
      </section>`
    ),
  };
};
