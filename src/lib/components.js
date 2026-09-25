import { site } from "../site.config.js";
import { esc, rich, map, join } from "./html.js";
import { icons } from "./icons.js";

/* ── Buttons ───────────────────────────────────────────────────────────────── */

/**
 * The App Store call to action. Every instance carries `data-appstore-link` so
 * the whole site can be repointed from one place, and a `data-cta` label so an
 * analytics snippet added later can tell them apart.
 */
export const appStoreButton = ({ label, variant = "primary", size = "", place = "page" }) => `
<a class="btn btn--${variant}${size ? ` btn--${size}` : ""}" href="${site.appStoreUrl}"
   data-appstore-link data-cta="${esc(place)}">
  ${icons.apple}<span>${esc(label)}</span>
</a>`;

export const linkButton = ({ label, href, variant = "ghost", size = "" }) => `
<a class="btn btn--${variant}${size ? ` btn--${size}` : ""}" href="${href}">
  <span>${esc(label)}</span>${icons.arrow}
</a>`;

/* ── Section scaffolding ───────────────────────────────────────────────────── */

export const sectionHead = ({ eyebrow, title, lead, align = "start" }) => `
<div class="sec__head${align === "center" ? " sec__head--center" : ""}" data-reveal>
  ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
  <h2 class="sec__title">${rich(title)}</h2>
  ${lead ? `<p class="sec__lead">${rich(lead)}</p>` : ""}
</div>`;

export const section = ({ id, className = "", tone = "", children }) => `
<section class="sec${tone ? ` sec--${tone}` : ""}${className ? ` ${className}` : ""}"${
  id ? ` id="${id}"` : ""
}>
  <div class="shell">${join(children)}</div>
</section>`;

/* ── Cards ─────────────────────────────────────────────────────────────────── */

export const featureCard = (item, index = 0) => `
<article class="card" data-reveal data-reveal-delay="${(index % 3) * 60}">
  <span class="card__icon">${icons[item.icon] || icons.shield}</span>
  <h3 class="card__title">${rich(item.title)}</h3>
  <p class="card__body">${rich(item.body)}</p>
</article>`;

export const pillarCard = (item, index = 0) => `
<article class="pillar" data-reveal data-reveal-delay="${index * 70}">
  <span class="pillar__icon">${icons[item.icon] || icons.shield}</span>
  <div>
    <h3 class="pillar__title">${rich(item.title)}</h3>
    <p class="pillar__body">${rich(item.body)}</p>
  </div>
</article>`;

/* ── Device mockup ─────────────────────────────────────────────────────────── */

/**
 * A CSS iPhone frame around a real capture of the shipping app. The screenshot
 * keeps its own status bar, so the frame adds only the bezel — no fake chrome.
 *
 * `width`/`height` are always set so the browser reserves the box before the
 * image decodes: this is the page's largest element and the main CLS risk.
 */
export const device = ({
  src,
  alt,
  width = 300,
  loading = "lazy",
  className = "",
  float = false,
}) => {
  const height = Math.round((width * 2868) / 1320);
  return `
<div class="device${className ? ` ${className}` : ""}"${float ? " data-float" : ""} style="--device-w:${width}px">
  <div class="device__frame">
    <span class="device__island" aria-hidden="true"></span>
    <img class="device__screen" src="${src}" alt="${esc(alt)}" width="${width}"
         height="${height}" loading="${loading}" decoding="async"${
           loading === "eager" ? ' fetchpriority="high"' : ""
         }>
  </div>
</div>`;
};

/* ── Steps ─────────────────────────────────────────────────────────────────── */

export const steps = (items) => `
<ol class="steps" role="list">
  ${map(
    items,
    (step, index) => `
  <li class="step" data-reveal data-reveal-delay="${index * 90}">
    <span class="step__num" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
    <h3 class="step__title">${rich(step.title)}</h3>
    <p class="step__body">${rich(step.body)}</p>
  </li>`
  )}
</ol>`;

/* ── Checklists ────────────────────────────────────────────────────────────── */

export const checklist = (items) => `
<ul class="checks" role="list">
  ${map(
    items,
    (item) => `
  <li data-reveal>
    <span class="checks__mark" aria-hidden="true">${icons.check}</span>
    <span>${rich(item)}</span>
  </li>`
  )}
</ul>`;

/* ── Comparison table ──────────────────────────────────────────────────────── */

const cell = (value, ui) => {
  if (value === true)
    return `<span class="yes">${icons.check}<span class="sr-only">${esc(ui.included)}</span></span>`;
  if (value === false) return `<span class="no" aria-label="${esc(ui.notIncluded)}">—</span>`;
  return rich(value);
};

export const pricingTable = ({ rows, note, label, ui }) => `
<div class="plans" data-reveal>
  <table class="plans__table">
    <caption class="sr-only">${esc(label)}</caption>
    <thead>
      <tr>
        <th scope="col"><span class="sr-only">${esc(label)}</span></th>
        <th scope="col"><span class="plans__name">${esc(ui.free)}</span></th>
        <th scope="col"><span class="plans__name plans__name--pro">${esc(ui.pro)}</span></th>
      </tr>
    </thead>
    <tbody>
      ${map(
        rows,
        (row) => `
      <tr>
        <th scope="row">${rich(row.label)}</th>
        <td data-label="${esc(ui.free)}">${cell(row.free, ui)}</td>
        <td data-label="${esc(ui.pro)}">${cell(row.pro, ui)}</td>
      </tr>`
      )}
    </tbody>
  </table>
  ${note ? `<p class="plans__note">${rich(note)}</p>` : ""}
</div>`;

/* ── Network transparency table ────────────────────────────────────────────── */

export const networkTable = ({ rows, columns, caption }) => `
<div class="net" data-reveal>
  <table class="net__table">
    <caption class="sr-only">${esc(caption)}</caption>
    <thead>
      <tr>${map(columns, (column) => `<th scope="col">${esc(column)}</th>`)}</tr>
    </thead>
    <tbody>
      ${map(
        rows,
        (row) => `
      <tr>
        <th scope="row">${rich(row.path)}</th>
        <td data-label="${esc(columns[1])}">${rich(row.when)}</td>
        <td data-label="${esc(columns[2])}">${rich(row.where)}</td>
      </tr>`
      )}
    </tbody>
  </table>
</div>`;

/* ── FAQ ───────────────────────────────────────────────────────────────────── */

/** Native <details> so it works without JS and is keyboard accessible. */
export const faqList = (faqs, { open = 0 } = {}) => `
<div class="faq" data-reveal>
  ${map(
    faqs,
    (entry, index) => `
  <details class="faq__item"${index === open ? " open" : ""}>
    <summary>
      <span>${esc(entry.q)}</span>
      <span class="faq__sign" aria-hidden="true"></span>
    </summary>
    <div class="faq__body">${map(entry.a, (p) => `<p>${rich(p)}</p>`)}</div>
  </details>`
  )}
</div>`;

/* ── Final CTA ─────────────────────────────────────────────────────────────── */

export const finalCta = ({ copy, privacyHref, appStoreLabel }) => `
<section class="cta" id="get">
  <div class="shell cta__inner" data-reveal>
    <h2 class="cta__title">${rich(copy.title)}</h2>
    <p class="cta__lead">${rich(copy.lead)}</p>
    <div class="cta__actions">
      ${appStoreButton({ label: appStoreLabel, place: "final", size: "lg" })}
      ${linkButton({ label: copy.secondary, href: privacyHref })}
    </div>
    ${copy.note ? `<p class="cta__note">${rich(copy.note)}</p>` : ""}
  </div>
</section>`;

/* ── Legal / support page scaffolding ──────────────────────────────────────── */

export const pageHero = ({ eyebrow, title, lead, meta }) => `
<section class="phero">
  <div class="shell phero__inner">
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
    <h1 class="phero__title">${rich(title)}</h1>
    ${lead ? `<p class="phero__lead">${rich(lead)}</p>` : ""}
    ${meta ? `<p class="phero__meta">${esc(meta)}</p>` : ""}
  </div>
</section>`;

/** Renders a block list: {h2, id, p[], ul[], after[]} */
export const prose = (blocks) => `
<div class="prose">
  ${map(
    blocks,
    (block) => `
  <section class="prose__block"${block.id ? ` id="${block.id}"` : ""}>
    ${block.h2 ? `<h2>${rich(block.h2)}</h2>` : ""}
    ${map(block.p || [], (p) => `<p>${rich(p)}</p>`)}
    ${block.ul?.length ? `<ul>${map(block.ul, (li) => `<li>${rich(li)}</li>`)}</ul>` : ""}
    ${map(block.after || [], (p) => `<p>${rich(p)}</p>`)}
  </section>`
  )}
</div>`;

export const tableOfContents = (blocks, title) => `
<nav class="toc" aria-label="${esc(title)}">
  <h2 class="toc__title">${esc(title)}</h2>
  <ul>
    ${map(
      blocks.filter((b) => b.h2 && b.id),
      (b) => `<li><a href="#${b.id}">${esc(b.h2)}</a></li>`
    )}
  </ul>
</nav>`;

export const contactCard = ({ title, body }) => `
<aside class="contact" id="contact" data-reveal>
  <span class="contact__icon">${icons.mail}</span>
  <h2>${esc(title)}</h2>
  <p>${rich(body)}</p>
  <a class="btn btn--primary" href="mailto:${site.supportEmail}" data-support-email>
    ${icons.mail}<span>${site.supportEmail}</span>
  </a>
</aside>`;
