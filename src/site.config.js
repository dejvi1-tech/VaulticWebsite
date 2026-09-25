/**
 * Vaultic website — single source of truth for anything that is not copy.
 *
 * Changing `url` repoints every canonical tag, Open Graph URL, sitemap entry,
 * hreflang link and JSON-LD `@id` on the site. Nothing else hardcodes it.
 */
export const site = {
  name: "Vaultic",

  /**
   * Production origin, no trailing slash.
   *
   * This is the address the live App Store listing and the in-app
   * Privacy/Support links already point at (`VaulticLinks.swift`). When the
   * custom domain is connected, change it here, run `npm run build`, and
   * update the same URL in App Store Connect and `VaulticLinks.swift`.
   */
  url: "https://vaulticphoto.netlify.app",

  /** App Store Connect "Apple ID" for the live listing, digits only. */
  appStoreId: "6763950462",
  appStoreUrl: "https://apps.apple.com/app/id6763950462",

  supportEmail: "support@vaulticapp.com",

  /** Apple's standard EULA, used unmodified — see VaulticLinks.swift. */
  appleEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",

  legalUpdated: { en: "September 2026", de: "September 2026" },
  copyrightYear: "2026",

  /** Set to a snippet string to add analytics later. Empty ships no trackers. */
  analyticsSnippet: "",

  /**
   * Who serves this website. Named in the privacy policy because a host
   * unavoidably receives the IP address and requested URL of every visitor —
   * the one thing the site cannot claim not to send. Update this together with
   * `url` if the site ever moves hosts.
   */
  host: {
    name: "Netlify",
    company: "Netlify, Inc.",
    country: { en: "United States", de: "USA" },
    privacyUrl: "https://www.netlify.com/privacy/",
  },

  /**
   * Required by German law (§5 DDG, formerly §5 TMG) from anyone offering a
   * commercial service to people in Germany — and an App Store app with a
   * German listing counts.
   *
   * Left empty on purpose: this is legal identity data that cannot be guessed,
   * and placeholder text here would be worse than no page at all. While the
   * required fields below are blank the Imprint page is not generated, no
   * footer links to it, and `npm run build` prints a reminder.
   *
   * Required for the page to appear: `name`, `street`, `postalCode`, `city`,
   * `country`. Everything else renders only when it has a real value, so an
   * individual developer does not end up with an empty "Registergericht" line.
   */
  impressum: {
    name: "",          // operator's legal name, person or company
    legalForm: "",     // optional, e.g. "Einzelunternehmen", "GmbH"
    street: "",        // e.g. "Musterstraße 1"
    postalCode: "",    // e.g. "10115"
    city: "",          // e.g. "Berlin"
    country: "",       // e.g. "Deutschland"
    email: "",         // optional; falls back to supportEmail
    phone: "",         // optional
    contactNote: "",   // optional, e.g. an alternative contact route
    register: "",      // optional, e.g. "Amtsgericht Berlin, HRB 123456"
    vatId: "",         // optional USt-IdNr., e.g. "DE123456789"
    responsible: "",   // optional, if different from `name`
  },
};

/**
 * Locales the site is built for.
 *
 * `en` is the root locale and lives at `/`. Every other locale is emitted
 * under its `dir`, so German is `/de/`, `/de/privacy` and so on.
 *
 * `hreflang` is the list of alternates emitted for that locale. English
 * carries the bare `en` plus `en-US`, and German `de` plus `de-DE`, so the two
 * target markets are stated precisely without excluding other English or
 * German-speaking regions.
 */
export const locales = [
  {
    code: "en",
    dir: "",
    label: "English",
    short: "EN",
    htmlLang: "en",
    ogLocale: "en_US",
    hreflang: ["en", "en-US"],
    isDefault: true,
  },
  {
    code: "de",
    dir: "de",
    label: "Deutsch",
    short: "DE",
    htmlLang: "de",
    ogLocale: "de_DE",
    hreflang: ["de", "de-DE"],
    isDefault: false,
  },
];

export const defaultLocale = locales[0];

/** Site-relative path for a page within a locale: ("de", "/privacy") → "/de/privacy". */
export const localePath = (locale, path = "/") => {
  const clean = path === "/" ? "" : path;
  const dir = locale.dir ? `/${locale.dir}` : "";
  return `${dir}${clean}` || "/";
};

/**
 * Absolute URL for a site-relative path ("/privacy" → "https://…/privacy").
 *
 * Directory roots keep their trailing slash so the canonical tag, `og:url` and
 * the sitemap all state the URL exactly as the host serves it.
 */
export const absolute = (path = "/") => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `${site.url}/`;
  const isDirRoot = locales.some((l) => l.dir && clean === `/${l.dir}`);
  return `${site.url}${clean}${isDirRoot ? "/" : ""}`;
};

/**
 * The Imprint page appears only when every legally required field is present.
 * Partial data is treated as no data: an incomplete §5 DDG notice is not a
 * §5 DDG notice.
 */
export const hasImpressum = () =>
  ["name", "street", "postalCode", "city", "country"].every((field) =>
    Boolean(site.impressum[field]?.trim())
  );

/** The contact address shown on the Imprint, falling back to support. */
export const impressumEmail = () => site.impressum.email?.trim() || site.supportEmail;
