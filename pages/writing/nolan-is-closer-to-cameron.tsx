import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-09-28",
  summary:
    "As a filmmaker, Nolan is much closer to James Cameron than to PTA or Scorsese.",
  tags: ["film"],
  title: "Nolan Is Closer to Cameron",
};

export default function NolanIsCloserToCameron(): ReactNode {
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
        I&apos;m still figuring out my theory on it, but what I&apos;ve got at
        this point is this: as a filmmaker, Nolan is much closer to James
        Cameron than, say, a PTA or Scorsese.
      </p>
      <p>
        <Added>
          Both are engineers of spectacle first. Big concept up front, practical
          effects, the event of it.
        </Added>{" "}
        <Edited>I&apos;m hoping</Edited> that now that he got his flowers for
        pretending to the latter, he&apos;ll swing back in the other direction.
      </p>
      <ProvenanceKey source="my messages, September 28, 2025" />
    </BlogPage>
  );
}
