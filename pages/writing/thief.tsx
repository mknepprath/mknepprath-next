import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-03-13",
  summary:
    "Frank's ideal life in Thief is a collage, a diamond, and a house of cards whose last card is cash.",
  tags: ["film"],
  title: "Thief Is a House of Cards",
};

export default function Thief(): ReactNode {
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
        In Michael Mann&apos;s Thief, the tough guy main character, Frank,
        uncharacteristically has a collage that he made that he carries around
        everywhere, containing what he considers his ideal life.{" "}
        <Edited>Frank has</Edited> his ideal life crystallized into a single
        kaleidoscopic image, the type you might find reflected in a diamond. For
        him, all the diamonds in the world are just a single job away, save for
        this one. His ideal life is a crystal: fragile, glass.
      </p>
      <p>
        Frank&apos;s ideal life is also a house of cards that he has been
        meticulously constructing for years, of which the final card is cold,
        hard cash, and lots of it. His new boss, Leo, sees the house; he even
        helps build it, thinking it will give him leverage, but money is the
        critical final piece. Without it, the house crumbles.
      </p>
      <p>
        It&apos;s obvious to us as the movie-watching public that Leo is not as
        he appears, and Frank should know this. What is less obvious is that
        Frank is not as he appears, and Leo absolutely does not see this.
      </p>
      <blockquote>
        <p>
          &ldquo;I run you; there is no discussion. You work until you are
          burned out, you are busted, or you&apos;re dead.&rdquo;
        </p>
      </blockquote>
      <p>
        Leo&apos;s speech is critical.{" "}
        <Edited>
          If it wasn&apos;t already clear that this is about a normal salary job
          under capitalism, the union comment may be the key.
        </Edited>{" "}
        Am I being asked to empathize with someone that I can&apos;t? Is that
        the point? He can&apos;t get what he wants by normal means, and
        that&apos;s part of why.
      </p>
      <p>
        When it ends, the building literally looks like diamonds shattering. It
        ends like a Wick movie. And it&apos;s a movie about professionals, even
        metatextually. <Edited>That&apos;s Mann.</Edited>
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, March 2025 to September 2026" />
    </BlogPage>
  );
}
