import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-03-23",
  summary:
    "A king made him a clown, a queen made him a lord, but first, God made him a man.",
  tags: ["film"],
  title: "The Man Who Laughs and the Frozen Smile",
};

export default function TheManWhoLaughs(): ReactNode {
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
        I was shocked by the glow-up in scale and depth of themes on display in
        The Man Who Laughs after learning that this came from the same director
        as The Cat and the Canary, <Edited>Paul Leni</Edited>, released just a
        year earlier.
      </p>
      <p>
        <Edited>Gwynplaine’s face</Edited> is legitimately disturbing, I think.
        At least uncomfortable. The idea of a frozen smile.
      </p>
      <p>
        Josiana<Edited>, the duchess,</Edited> may be one of the most
        interesting characters of 1920s cinema. She did not laugh. One small
        moment I loved: the match cut from Josiana’s empty chair, where
        she’s supposed to be sitting, to the chair at the Southwark Fair, where
        she then does sit. Lots of fun stylistic choices in this. Dea
        <Added>, who is blind,</Added> doesn’t need to read the note; she can
        smell the duchess on it.
      </p>
      <p>
        “You shall see—my Mystery Play—like Shakespeare—only much better!”{" "}
        <Edited>Romeo and Juliet, I suppose.</Edited>
      </p>
      <blockquote>
        <p>
          “A king made me a clown. A queen made me a lord. But first, God made
          me a man.”
        </p>
      </blockquote>
      <ProvenanceKey source="my notes and Letterboxd reviews, March 2025" />
    </BlogPage>
  );
}
