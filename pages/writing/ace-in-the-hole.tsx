import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-09-05",
  summary:
    "What lingers isn't supernatural but silhouette.",
  tags: ["film"],
  title: "Ace in the Hole Taught Me What a Haunting Is",
};

export default function AceInTheHole(): ReactNode {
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
        I&apos;ve officially watched a movie so good I&apos;ve been telling a
        bunch of people about it: Ace in the Hole (1951).
      </p>
      <p>
        After watching countless supernatural horror films, it was this one
        that taught me the true meaning of a haunting. What lingers isn&apos;t
        supernatural but silhouette; the hole created by the evidence of life
        absent life. The most striking moment is when the party stops: the
        crowds clear out, and what&apos;s left is trash, signage, and pain.
      </p>
      <p>
        At first I thought this was where the story ends, but then I realized
        it&apos;s also where it begins: a curio shop on emptied land,
        capitalizing on the tragedy that cleared it out. Tatum leaves a gash in
        New Mexico on top of the one that was already there, the one he framed
        his story around to begin with: &ldquo;Ancient Curse Entombs Man.&rdquo;
      </p>
      <h2 id="the-curse">The Curse</h2>
      <p>
        How much is this about place? This area is meaningless but quickly
        becomes the most important area. Now it&apos;s literally haunted.
      </p>
      <p>
        Tatum is a real schmuck. <Edited>He adds</Edited> six extra days in the
        hole to make the story better, and he&apos;s incentivizing others to
        also want that. He gambled with a man&apos;s life thinking he had an
        out, or at least that it&apos;d be no problem. (Oh my gosh, Ace in the
        Hole.)
      </p>
      <p>
        &ldquo;Ancient Curse Entombs Man&rdquo; can be taken as a critique of
        humanity, even. The curse is our hunger for sensationalism at any cost,
        including the exploitation of human suffering. Leo was digging for
        pottery, so he himself was exploiting the &ldquo;ancient curse,&rdquo;
        which is not Native American spirits, but what happened to them and by
        whom. All the Indian curios: the shop is evidence of a previous party
        generated from a great tragedy.
      </p>
      <p>
        <Added>Two lines stuck with me:</Added> &ldquo;Tell him we&apos;ll
        have a big coming-out party for him,&rdquo; and, once it&apos;s over,
        &ldquo;The circus is over.&rdquo;
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, September 2025" />
    </BlogPage>
  );
}
