import { format, isValid, parseISO } from "date-fns";

/**
 * Reads a feed timestamp.
 *
 * Most of the feeds hand back ISO 8601, which is all parseISO accepts.
 * Letterboxd is an RSS feed and sends RFC 822 instead — "Mon, 7 Dec 2026
 * 13:40:49 +1300" — which parseISO rejects, and the Invalid Date it returns
 * then throws out of format() and takes the whole page down. Date's own
 * parser handles that shape, so it gets the second look.
 */
function parse(value: string | Date): Date {
  if (typeof value !== "string") return value;
  const iso = parseISO(value);
  return isValid(iso) ? iso : new Date(value);
}

/**
 * Formats an instant in UTC rather than the viewer's zone.
 *
 * Feed timestamps arrive as UTC instants and are rendered on the server, where
 * the zone is always UTC. Formatting them locally produces different text in
 * the browser, which React reports as a hydration error and Cypress fails the
 * page on.
 *
 * An unparseable timestamp returns "" rather than throwing: a feed is other
 * people's data, and a missing dateline is a better outcome than a page that
 * renders nothing at all.
 */
export function formatUTC(value: string | Date, pattern: string): string {
  const date = parse(value);
  if (!isValid(date)) return "";
  const utc = new Date(date.getTime() + date.getTimezoneOffset() * 60_000);
  return format(utc, pattern);
}
