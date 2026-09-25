/** Tiny HTML helpers. No dependencies, no template engine, no runtime cost. */

const ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escape text destined for markup. Used for every value that comes from copy. */
export const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

/**
 * Copy is authored in plain text and may carry a few inline conventions:
 *   **bold**            → <strong>
 *   *emphasis*          → <em>
 *   `code`              → <code>
 *   [label](/path)      → <a>
 * Everything else is escaped first, so copy can never inject markup.
 */
export const rich = (value = "") =>
  esc(value)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\s][^*]*)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, '<code class="code">$1</code>')
    .replace(
      /\[([^\]]+)\]\(([^)\s]+)\)/g,
      (_m, label, href) =>
        `<a href="${href}"${
          href.startsWith("http") ? ' rel="noopener"' : ""
        }>${label}</a>`
    );

/** Join fragments, dropping anything falsy, so `cond && frag` reads cleanly. */
export const join = (...parts) => parts.flat(Infinity).filter(Boolean).join("");

/** Render a list of items through a renderer. */
export const map = (items = [], render) => items.map(render).join("");
