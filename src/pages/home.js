import { localePath } from "../site.config.js";
import { esc, rich, map, join } from "../lib/html.js";
import { icons } from "../lib/icons.js";
import {
  appStoreButton,
  linkButton,
  section,
  sectionHead,
  featureCard,
  pillarCard,
  device,
  steps,
  checklist,
  pricingTable,
  networkTable,
  faqList,
  finalCta,
} from "../lib/components.js";

/**
 * The marketing page, in eight sections: hero, trust, features, how it works,
 * pricing, security and network, FAQ, call to action.
 *
 * It used to run to thirteen. Live Photos, backup and "why we're different"
 * each had a section of their own; they are now a card in the features grid or
 * a line in the security section, which says the same thing in a tenth of the
 * scrolling. A visitor arriving from the App Store decides in seconds, and a
 * long page spends that budget before reaching the price.
 */

/* ── Hero ──────────────────────────────────────────────────────────────────── */

/** The headline's second line carries the gradient. */
const headline = (title) => {
  const [first, ...rest] = title.split("\n");
  return `${esc(first)}<br><span class="grad">${esc(rest.join(" "))}</span>`;
};

const hero = (copy) => `
<section class="hero">
  <div class="hero__aurora" aria-hidden="true">
    <span class="orb orb--a"></span>
    <span class="orb orb--b"></span>
  </div>
  <div class="hero__grid-lines" aria-hidden="true"></div>

  <div class="shell hero__inner">
    <div class="hero__copy">
      <p class="eyebrow eyebrow--pill" data-hero="1">
        <span class="dot" aria-hidden="true"></span>${esc(copy.hero.eyebrow)}
      </p>
      <h1 class="hero__title" data-hero="2">${headline(copy.hero.title)}</h1>
      <p class="hero__lead" data-hero="3">${rich(copy.hero.lead)}</p>

      <div class="hero__actions" data-hero="4">
        ${appStoreButton({ label: copy.hero.primaryCta, size: "lg", place: "hero" })}
        ${linkButton({ label: copy.hero.secondaryCta, href: "#how", size: "lg" })}
      </div>

      <ul class="hero__chips" data-hero="5" role="list">
        ${map(copy.hero.chips, (chip) => `<li class="chip">${icons.check}<span>${esc(chip)}</span></li>`)}
      </ul>
    </div>

    <div class="hero__stage" data-hero="6">
      <div class="hero__halo" aria-hidden="true"></div>
      ${device({
        src: "/assets/device/lock.webp",
        alt: copy.hero.deviceAlt,
        width: 300,
        loading: "eager",
        float: true,
      })}
      ${map(
        copy.hero.floaters,
        (floater, index) => `
      <div class="floater floater--${index + 1}" aria-hidden="true">
        <span class="floater__icon">${icons[floater.icon]}</span>
        <span class="floater__text">
          <strong>${esc(floater.label)}</strong>
          <small>${esc(floater.note)}</small>
        </span>
      </div>`
      )}
    </div>
  </div>

  <div class="shell">
    <h2 class="sr-only">${esc(copy.ui.trustHeading)}</h2>
    <div class="pillars">${map(copy.pillars, pillarCard)}</div>
  </div>
</section>`;

/* ── Features ──────────────────────────────────────────────────────────────── */

const features = (copy) =>
  section({
    id: "features",
    tone: "panel",
    children: [
      sectionHead({
        eyebrow: copy.features.eyebrow,
        title: copy.features.title,
        lead: copy.features.lead,
        align: "center",
      }),
      `<div class="grid grid--features" data-spotlight>${map(copy.features.items, featureCard)}</div>`,
    ],
  });

/* ── How it works ──────────────────────────────────────────────────────────── */

const how = (copy) =>
  section({
    id: "how",
    children: [
      sectionHead({
        eyebrow: copy.how.eyebrow,
        title: copy.how.title,
        align: "center",
      }),
      steps(copy.how.steps),
    ],
  });

/* ── Pricing ───────────────────────────────────────────────────────────────── */

const pricing = (copy) =>
  section({
    id: "pricing",
    tone: "panel",
    children: [
      sectionHead({
        eyebrow: copy.pricing.eyebrow,
        title: copy.pricing.title,
        lead: copy.pricing.lead,
        align: "center",
      }),
      pricingTable({
        rows: copy.pricing.rows,
        note: copy.pricing.note,
        label: copy.pricing.eyebrow,
        ui: copy.ui,
      }),
      `<div class="plans__cta" data-reveal>${appStoreButton({
        label: copy.pricing.cta,
        size: "lg",
        place: "pricing",
      })}</div>`,
    ],
  });

/* ── Security & network ────────────────────────────────────────────────────── */

const codeBlock = (rows) => `
<div class="codeblock" data-reveal>
  <div class="codeblock__bar" aria-hidden="true"><i></i><i></i><i></i></div>
  <pre><code>${map(rows, (row) => {
    if (row.blank) return "\n";
    if (row.comment) return `<span class="c-cm"># ${esc(row.comment)}</span>\n`;
    return `${esc(row.line)}\n`;
  })}</code></pre>
</div>`;

const security = (copy) => {
  const s = copy.security;
  return `
<section class="sec" id="security">
  <div class="shell">
    ${sectionHead({ eyebrow: s.eyebrow, title: s.title, lead: s.lead })}

    <div class="security__grid">
      ${checklist(s.items)}
      ${codeBlock(s.code)}
    </div>

    <div class="net__head" data-reveal>
      <h3>${esc(s.networkTitle)}</h3>
      <p>${rich(s.networkLead)}</p>
    </div>
    ${networkTable({ rows: s.network, columns: s.networkColumns, caption: s.networkTitle })}
    <p class="net__after" data-reveal>${rich(s.networkAfter)}</p>

    <div class="limits__grid">
      <div class="limits__media" data-reveal>
        ${device({
          src: "/assets/device/browser.webp",
          alt: s.browserAlt,
          width: 226,
          className: "device--sm",
        })}
      </div>
      <div class="limits" data-reveal>
        <h3 class="limits__title">${esc(s.limitsTitle)}</h3>
        <ul role="list">${map(
          s.limits,
          (item) => `<li><span aria-hidden="true">—</span><span>${rich(item)}</span></li>`
        )}</ul>
      </div>
    </div>
  </div>
</section>`;
};

/* ── FAQ ───────────────────────────────────────────────────────────────────── */

const faq = (copy) =>
  section({
    id: "faq",
    tone: "panel",
    children: [
      sectionHead({
        eyebrow: copy.faq.eyebrow,
        title: copy.faq.title,
        lead: copy.faq.lead,
        align: "center",
      }),
      faqList(copy.faq.items),
    ],
  });

/* ── Page ──────────────────────────────────────────────────────────────────── */

export const page = ({ locale, copy }) => ({
  route: "/",
  path: localePath(locale, "/"),
  locale,
  copy,
  title: copy.meta.home.title,
  description: copy.meta.home.description,
  faqs: copy.faq.items,
  bodyClass: "home",
  body: join(
    hero(copy),
    features(copy),
    how(copy),
    pricing(copy),
    security(copy),
    faq(copy),
    finalCta({
      copy: copy.cta,
      privacyHref: localePath(locale, "/privacy"),
      appStoreLabel: copy.hero.primaryCta,
    })
  ),
});
