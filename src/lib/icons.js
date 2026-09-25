/**
 * Inline SVG icons. Inline rather than an icon font or sprite sheet: no extra
 * request, no FOUT, and each icon inherits `currentColor` from its card.
 *
 * All are 24×24, stroke-based, and drawn to sit on a dark surface.
 */
const svg = (paths, { fill = false } = {}) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${
    fill
      ? 'fill="currentColor"'
      : 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"'
  }>${paths}</svg>`;

export const icons = {
  apple: svg(
    '<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>',
    { fill: true }
  ),
  lock: svg(
    '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><circle cx="12" cy="15.5" r="1.4"/>'
  ),
  faceid: svg(
    '<path d="M4 8.5V6a2 2 0 0 1 2-2h2.5M20 8.5V6a2 2 0 0 0-2-2h-2.5M4 15.5V18a2 2 0 0 0 2 2h2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5"/><path d="M9 10v1.5M15 10v1.5M12 10v3.2h-.9M9.6 15.6a3.4 3.4 0 0 0 4.8 0"/>'
  ),
  shield: svg(
    '<path d="M12 3.2 5 6v5.4c0 4.2 2.8 7.6 7 9.4 4.2-1.8 7-5.2 7-9.4V6z"/><path d="m9.2 12.1 2 2 3.6-3.9"/>'
  ),
  check: svg('<path d="m5 12.6 4.2 4.2L19 7"/>'),
  live: svg(
    '<circle cx="12" cy="12" r="2.6"/><path d="M7.4 7.4a6.5 6.5 0 0 0 0 9.2M16.6 16.6a6.5 6.5 0 0 0 0-9.2M4.6 4.6a10.4 10.4 0 0 0 0 14.8M19.4 19.4a10.4 10.4 0 0 0 0-14.8"/>'
  ),
  album: svg(
    '<rect x="3.5" y="6.5" width="17" height="13" rx="2.5"/><path d="M7 6.5V5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 5v1.5M7.5 16l3-3.4 2.4 2.6 2-2.1 2.6 2.9"/>'
  ),
  doc: svg(
    '<path d="M13.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"/><path d="M13.5 3.5V9H19M8.5 13.5h7M8.5 16.5h4.5"/>'
  ),
  globe: svg(
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.2 2.3 3.4 5.3 3.4 8.5S14.2 18.2 12 20.5c-2.2-2.3-3.4-5.3-3.4-8.5S9.8 5.8 12 3.5z"/>'
  ),
  trash: svg(
    '<path d="M4.5 6.5h15M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5M6.5 6.5 7.4 19a2 2 0 0 0 2 1.9h5.2a2 2 0 0 0 2-1.9l.9-12.5"/><path d="M10.5 10.5v6M13.5 10.5v6"/>'
  ),
  pulse: svg(
    '<path d="M3.5 12.5h3.2l2-5.4 3.4 9.8 2.2-4.4h6.2"/>'
  ),
  share: svg(
    '<path d="M12 15.5V4.2M8.4 7.6 12 4l3.6 3.6"/><path d="M5.5 13v5.5a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V13"/>'
  ),
  key: svg(
    '<circle cx="8.4" cy="8.4" r="3.9"/><path d="m11.2 11.2 8.3 8.3M16.4 16.4l1.8-1.8M13.8 13.8l1.8-1.8"/>'
  ),
  cloud: svg(
    '<path d="M7 18.5a4 4 0 0 1-.4-8A5.2 5.2 0 0 1 16.8 9.2 3.9 3.9 0 0 1 17.4 17"/><path d="M12 20.5v-8M9.2 15.2 12 12.4l2.8 2.8"/>'
  ),
  transfer: svg(
    '<path d="M4 8.5h13.5M14 5l3.5 3.5L14 12M20 15.5H6.5M10 12l-3.5 3.5L10 19"/>'
  ),
  eye: svg(
    '<path d="M2.8 12S6.4 5.8 12 5.8 21.2 12 21.2 12 17.6 18.2 12 18.2 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>'
  ),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="m15.8 15.8 4 4"/>'),
  bolt: svg('<path d="M13.2 3.5 5.5 13.4h5.1l-.8 7.1 7.7-9.9h-5.1z"/>'),
  sparkle: svg(
    '<path d="m12 3.5 1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 17.2 19.2 19l1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'
  ),
  arrow: svg('<path d="M5 12h13M13 6.5 18.5 12 13 17.5"/>'),
  mail: svg(
    '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 6.6 5a1.5 1.5 0 0 0 1.8 0l6.6-5"/>'
  ),
};
