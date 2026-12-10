import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-07-16",
  summary:
    "I think I'm nearing a core truth of a certain type of entertainment.",
  tags: ["film"],
  title: "It All Comes Down to Clowning",
};

export default function ItAllComesDownToClowning(): ReactNode {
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
        I think I&apos;m nearing a core truth of a certain type of
        entertainment media: it all comes down to clowning.
      </p>
      <p>
        <Edited>I just</Edited> watched The Muppet Movie and Superman, and
        I&apos;m like, these are the same.{" "}
        <Added>
          Both commit completely to a silly premise without winking at the
          audience, and that earnestness is the whole trick.
        </Added>
      </p>
      <ProvenanceKey source="my messages, July 16, 2025" />
    </BlogPage>
  );
}
