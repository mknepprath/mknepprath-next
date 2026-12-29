import { decodeHTML } from "entities";

// Feeds hand over review text as HTML. This returns plain text, to be rendered
// as text: entities are decoded after the tags are gone, so an escaped "<b>"
// stays visible characters and never becomes markup.
export function htmlToPlainText(html: string): string {
  return decodeHTML(
    html
      // Newlines in the source are only whitespace; breaks come from tags.
      .replace(/\s+/g, " ")
      .replace(/<br\b[^>]*>/gi, "\n")
      .replace(/<\/(p|div|blockquote|li|ul|ol|h[1-6])>/gi, "\n\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const LINK = /<a\b[^>]*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi;

// For places that can't carry markup but still need the destination, such as a
// status posted elsewhere: each link becomes "text (url)".
export function htmlToPlainTextWithLinks(html: string, baseUrl: string): string {
  const urls: string[] = [];

  // URLs sit behind placeholders so they are not entity-decoded a second time.
  const marked = html.replace(LINK, (_match, double, single, label) => {
    let url: URL;
    try {
      url = new URL(decodeHTML(double ?? single), baseUrl);
    } catch {
      return label;
    }
    if (!/^https?:$/.test(url.protocol)) return label;

    const marker = `\0${urls.push(url.href) - 1}\0`;
    const text = htmlToPlainText(label);
    // A bare URL as its own link text would only be said twice.
    return !text || /^(https?:\/\/|www\.)\S+$/.test(text)
      ? marker
      : `${label} (${marker})`;
  });

  return htmlToPlainText(marked).replace(/\0(\d+)\0/g, (_match, i) => urls[+i]);
}
