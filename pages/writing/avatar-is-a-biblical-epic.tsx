import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-12-26",
  summary:
    "The storytelling style of the Avatar movies is literally biblical epic.",
  tags: ["film"],
  title: "Avatar Is a Biblical Epic",
};

export default function AvatarIsABiblicalEpic(): ReactNode {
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
        I figured out on this last viewing that the style of storytelling for
        these is literally biblical epic.
      </p>
      <p>
        <Added>The sequels get less credit than they deserve.</Added> It does go
        back to the first one for sure, but it completely subverts the whole
        white savior arc from the first one in the next two. The main guy being
        there is almost like a permanent curse on the planet, in a way, and
        humanity&apos;s presence there is never not depicted as completely evil.
      </p>
      <p>
        <Added>One more thing:</Added> Avatar will be the first $3 billion
        movie, and it&apos;s because it will slide past that riding on inflation
        alone.
      </p>
      <ProvenanceKey source="my messages, December 25, 2025 to January 21, 2026" />
    </BlogPage>
  );
}
