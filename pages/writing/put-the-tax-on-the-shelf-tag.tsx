import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-04-29",
  summary: "Stores are switching to digital price tags. They should include tax.",
  title: "Put the Tax on the Shelf Tag",
};

export default function PutTheTaxOnTheShelfTag(): ReactNode {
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
        Now that all the stores are adding digital price tags, it&apos;d be
        cool if they included tax on the store shelves.
      </p>
      <p>
        <Edited>It</Edited> seems like something one company will do, and then
        customers will demand the transparency. Although, granted, Amazon
        could&apos;ve been doing it this whole time, and they still don&apos;t.
      </p>
      <ProvenanceKey source="my messages, April 29, 2025" />
    </BlogPage>
  );
}
