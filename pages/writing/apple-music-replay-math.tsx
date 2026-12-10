import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: false,
  publishedAt: "2026-12-03",
  summary: "Apple Music's year-end stats say I listen to over 12 hours of music a day.",
  title: "Apple Music Replay Math Doesn't Check Out",
};

export default function AppleMusicReplayMath(): ReactNode {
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
        <Added>Apple Music Replay came out with my numbers for the year.</Added>{" "}
        The math doesn&apos;t check out, <Edited>in my opinion</Edited>.
        That&apos;s over 12 hours of music a day for me. No way.
      </p>
      <p>
        <Added>It also left off my percentile.</Added> Apple Music assumed
        I&apos;d be too embarrassed to know my percentile, I guess.
      </p>
      <ProvenanceKey source="my messages, December 3, 2026" />
    </BlogPage>
  );
}
