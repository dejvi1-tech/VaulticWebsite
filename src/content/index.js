/**
 * Locale → copy. Adding a language is a new pair of files plus an entry here
 * and in `locales` in `src/site.config.js`. Nothing else changes.
 */
import * as en from "./en.js";
import * as de from "./de.js";
import * as legalEn from "./legal.en.js";
import * as legalDe from "./legal.de.js";

export const content = {
  en: { ...en, legal: legalEn },
  de: { ...de, legal: legalDe },
};

/**
 * The English file is the reference shape. Any key missing from a translation
 * would render as `undefined` in production, so the build compares them and
 * refuses to write anything if they have drifted apart.
 */
export const compareShapes = (reference = "en") => {
  const problems = [];

  const walk = (a, b, path) => {
    if (a === null || typeof a !== "object") return;
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) {
        problems.push(`${path}: expected an array`);
        return;
      }
      // Arrays of copy may differ in length between languages; only their
      // element shape has to match, so the first entry is enough.
      if (a.length && b.length) walk(a[0], b[0], `${path}[0]`);
      return;
    }
    for (const key of Object.keys(a)) {
      if (!(key in (b || {}))) {
        problems.push(`${path}.${key}`);
        continue;
      }
      walk(a[key], b[key], `${path}.${key}`);
    }
  };

  for (const [code, bundle] of Object.entries(content)) {
    if (code === reference) continue;
    walk(content[reference], bundle, code);
  }
  return problems;
};
