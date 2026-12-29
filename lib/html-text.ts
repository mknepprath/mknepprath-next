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
