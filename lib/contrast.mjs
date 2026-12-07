/**
 * WCAG 2.1 relative luminance and contrast ratio.
 *
 * Plain JS so the lint script (node, no build step) and the guidebook page
 * (TypeScript, bundled) can measure contrast with the same code rather than
 * each carrying its own copy of the formula.
 *
 * Alpha is ignored: a translucent color's contrast depends on what is behind
 * it, which neither caller knows. Pass composited values if it matters.
 *
 * @see https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 */

/**
 * `#abc`, `#aabbcc`, `#aabbccdd`, `rgb(1 2 3)` or `rgba(1, 2, 3, 0.5)` → `[r, g, b]`
 * on 0–255. Returns null for anything else, including named colors.
 * @param {string} color
 * @returns {[number, number, number] | null}
 */
export function parseColor(color) {
  const text = color.trim();

  const hex = /^#([0-9a-f]{3,8})$/i.exec(text);
  if (hex) {
    const digits = hex[1];
    if (digits.length === 3 || digits.length === 4) {
      return /** @type {[number, number, number]} */ (
        [...digits.slice(0, 3)].map((d) => parseInt(d + d, 16))
      );
    }
    if (digits.length === 6 || digits.length === 8) {
      return /** @type {[number, number, number]} */ (
        [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16))
      );
    }
    return null;
  }

  const fn = /^rgba?\(([^)]*)\)$/i.exec(text);
  if (fn) {
    const parts = fn[1].match(/[\d.]+%?/g);
    if (!parts || parts.length < 3) return null;
    const channels = parts.slice(0, 3).map((part) =>
      part.endsWith("%") ? (parseFloat(part) / 100) * 255 : parseFloat(part),
    );
    if (channels.some(Number.isNaN)) return null;
    return /** @type {[number, number, number]} */ (channels);
  }

  return null;
}

/**
 * @param {[number, number, number]} rgb
 * @returns {number} 0 (black) to 1 (white)
 */
export function relativeLuminance([r, g, b]) {
  const [R, G, B] = [r, g, b].map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/**
 * @param {string} a
 * @param {string} b
 * @returns {number | null} 1 to 21, or null if either color didn't parse
 */
export function contrastRatio(a, b) {
  const first = parseColor(a);
  const second = parseColor(b);
  if (!first || !second) return null;

  const light = Math.max(relativeLuminance(first), relativeLuminance(second));
  const dark = Math.min(relativeLuminance(first), relativeLuminance(second));
  return (light + 0.05) / (dark + 0.05);
}
