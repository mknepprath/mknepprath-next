import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-10-08",
  summary:
    "A living document of how a project should look at any given time.",
  tags: ["ai"],
  title: "Write a Conformance Doc for Every Project",
};

export default function WriteAConformanceDoc(): ReactNode {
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
        I&apos;ve started generating conformance docs for every project:{" "}
        <Edited>live documents</Edited> of how the project should look at any
        given time. <Edited>They</Edited> seem to help a lot with keeping
        things in line, and with scope creep.
      </p>
      <p>
        <Added>
          When an agent is doing most of the typing, it needs something to
          check its work against that isn&apos;t the code it just wrote.
        </Added>{" "}
        Mine has a whole known constraints section.
      </p>
      <ProvenanceKey source="my messages, October 5 and 8, 2026" />
    </BlogPage>
  );
}
