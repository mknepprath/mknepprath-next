import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-10-22",
  summary:
    "Minus One was meant to be seen in black and white.",
  tags: ["film"],
  title: "Godzilla Minus One Should Be Black and White",
};

export default function GodzillaMinusOneBlackAndWhite(): ReactNode {
  return (
    <BlogPage
      dateTime={meta.publishedAt}
      description={meta.summary}
      title={meta.title}
    >
      <header>
        <h1>{meta.title}</h1>
      </header>
      <p>
        I&apos;m completely certain Minus One was meant to be seen in black and
        white, but I&apos;m not sure the director has ever said this. It looks
        so much better and makes so much more sense in that format.
      </p>
      <p>
        <Added>It&apos;s also the sequel the original deserved.</Added> Minus
        One is like they said, &ldquo;what if Raids Again was the worst thing to
        ever happen to this franchise, and we made what the sequel should&apos;ve
        actually been if we&apos;d continued the allegory?&rdquo;
      </p>
      <ProvenanceKey source="my messages, September 5, 2023 and October 22, 2025" />
    </BlogPage>
  );
}
