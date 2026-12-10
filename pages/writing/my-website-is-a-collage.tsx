import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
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
      <p>
        I guess the grid on my site is most equivalent to an automatic
        Pinterest board? I wonder if I could literally populate a Pinterest
        board with these tiles.
      </p>
      <p>
        <Added>I used to be on Pinterest a lot,</Added> mostly curating other
        work: art and illustration. I was pretty active, and apparently the algo
        was going nuts recommending my pins. <Edited>Then it</Edited> just
        stopped at one point.
      </p>
      <ProvenanceKey source="my messages, September 16–18, 2026" />
    </BlogPage>
  );
}
