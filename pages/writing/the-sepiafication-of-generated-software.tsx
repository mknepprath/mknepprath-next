import BlogPage from "@core/blog-page";
import { Added, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-11-06",
  summary:
    "Every generated site is starting to look the same.",
  tags: ["ai"],
  title: "The Sepiafication of Generated Software",
};

export default function SepiaficationOfGeneratedSoftware(): ReactNode {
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
        <Added>
          A friend shared a site this week that had the look. You&apos;ve seen
          it: the same layout, the same type, the same tone in the copy.
        </Added>{" "}
        The sepiafication of all generated software is happening right now.
      </p>
      <p>
        <Added>
          Like a sepia filter, it makes anything look finished and erases
          whatever was specific about it. And it isn&apos;t new. The generated
          sites look like this because the sites they learned from already did.
          The models averaged the web we had and handed it back as the
          default.
        </Added>
      </p>
      <ProvenanceKey source="my messages, November 6, 2026" />
    </BlogPage>
  );
}
