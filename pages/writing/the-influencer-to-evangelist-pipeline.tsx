import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-09-12",
  summary:
    "Companies see the value in a community but don't know how to build one.",
  title: "The Influencer-to-Evangelist Pipeline",
};

export default function InfluencerToEvangelist(): ReactNode {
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
        <Added>AI companies are hiring the people who built audiences around them.</Added>{" "}
        I actually saw this pattern in tech before: the design
        influencer-to-platform evangelist pipeline. <Edited>It</Edited> feels
        very similar.
      </p>
      <p>
        Companies see the value in it but don&apos;t know how to build it on
        their own, and it&apos;s often easier to just pull someone in who has
        already started building a community.
      </p>
      <ProvenanceKey source="my messages, September 12, 2026" />
    </BlogPage>
  );
}
