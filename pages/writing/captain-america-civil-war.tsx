import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-07-14",
  summary:
    "Captain America: Civil War is an Avengers 2.5 that takes away from Cap, who needed a stripped-down, character-focused third movie.",
  tags: ["film"],
  title: "Civil War Should Have Been an Avengers Movie",
};

export default function CaptainAmericaCivilWar(): ReactNode {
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
        I think I would like this a whole lot more if it had been Avengers:
        Civil War instead of Captain America: Civil War. The Avengers movies
        have always been Iron Man’s movies, so the fact that this is an
        Avengers 2.5 takes away from Cap, who would have benefited from an Iron
        Man 3-like intimate look at the character at this point, and would’ve
        been able to put more focus on the thread coming out of Winter Soldier,
        which gets kind of lost here.
      </p>
      <p>
        I guess it’s really meant to operate as an Ultron sequel and a Cap
        sequel, but the latter required not having all the Avengers. All of
        them being there tips the scales. And I’m not even sure the two sequels
        meshed that well. I feel like I could pull out scenes from this and
        piece together the skeleton of a Cap 3 and probably pull out an entire
        Avengers unscathed. It’s a long movie; they’re both there.
      </p>
      <p>
        The beauty of Civil War is that <Edited>Tony Stark and Steve Rogers</Edited>{" "}
        both start on opposite sides in their origin story films and both end
        up flip-flopping by the time this film comes around.
      </p>
      <p>
        Also, the American-style action sequences are fairly incoherent up
        until the final battle. <Edited>The Daredevil show</Edited> had come out
        at this point, so there’s really no excuse for this. As an Avengers
        2.5, I enjoy it! But it’s definitely a step down.
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, November 2024 to July 2025" />
    </BlogPage>
  );
}
