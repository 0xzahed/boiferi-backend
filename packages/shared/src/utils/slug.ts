/**
 * Convert arbitrary text into a URL-safe slug.
 *
 * - ASCII alphanumerics are kept.
 * - Common Latin-1 accented characters are transliterated to their base form.
 * - All other non-alphanumeric characters are replaced with `-`.
 * - Never returns an empty string: falls back to `category` when nothing
 *   usable remains (e.g. input is only CJK/whitespace/symbols).
 */
export function slugify(text: string, fallback = 'category'): string {
  const base = (text ?? '')
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip combining diacritics
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base.length > 0 ? base : fallback;
}
