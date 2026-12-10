import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-11-21",
  summary:
    "Going digital-only was an anti-consumer move from the beginning.",
  title: "Digital-Only Made Us Renters",
};

export default function DigitalOnlyMadeUsRenters(): ReactNode {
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
        <Edited>It&apos;s</Edited> becoming more and more obvious that going
        digital only was a very anti-consumer move from the beginning.{" "}
        <Edited>It</Edited> made us all renters.
      </p>
      <p>
        <Added>It&apos;s why I still buy discs.</Added> There are quite a few
        movies where I&apos;ve realized I&apos;m relying on these companies to
        make them available, and that&apos;s no guarantee. Nice to have the
        artifact, and therefore claim to be a part of the film preservation
        movement.
      </p>
      <ProvenanceKey source="my messages, March 1, 2024 and November 21, 2026" />
    </BlogPage>
  );
}
