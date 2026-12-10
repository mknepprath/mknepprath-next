import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-09-17",
  summary:
    "Like the collage in Thief, except you can expand and explore it.",
  title: "My Website Is a Collage",
};

export default function MyWebsiteIsACollage(): ReactNode {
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
        In Thief, the tough-guy main character uncharacteristically has a
        collage that he made that he carries around everywhere, containing what
        he considers his ideal life.
      </p>
      <p>
        The little grid on my website is that, except you can literally expand
        and explore it. And it&apos;s my life, not <Edited>my</Edited> ideal
        life, I guess. The &ldquo;walked&rdquo; tiles have my favorite green.
      </p>
      <ProvenanceKey source="my messages, September 16–18, 2026" />
    </BlogPage>
  );
}
