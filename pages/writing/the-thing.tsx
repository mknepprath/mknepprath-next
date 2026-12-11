import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-05-04",
  summary:
    "Every time I put on The Thing, I realize I don't actually know where it's heading.",
  tags: ["film"],
  title: "The Thing Is Infinitely Rewatchable",
};

export default function TheThing(): ReactNode {
  return (
    <BlogPage
      dateTime={meta.publishedAt}
      description={meta.summary}
      title={meta.title}
    >
      <header>
        <h1>{meta.title}</h1>
      </header>
      <blockquote>
        <p>&ldquo;They aren&apos;t labeled, chum.&rdquo;</p>
      </blockquote>
      <p>
        <Edited>The Thing seems</Edited> written to be infinitely rewatchable. Every time I put
        this on, I realize I don&apos;t actually know where it&apos;s heading. I
        recall key beats, the famous scenes, but not who dies, how they die, or
        the order in which they die. There are a number of films where I&apos;ve
        stated that I wished I could see them for the first time again; this
        film manages that with every viewing.
      </p>
      <p>
        This is achieved through the ambiguity of the mystery at the core of
        it, one that seems to change shape in my memory and then gets
        course-corrected the next time I watch it. For example, the blood bags
        scene wouldn&apos;t hang together if not for the fact that solving the
        mystery matters far less than the tension created by the
        near-impossible scenario. It&apos;s a feature of the storytelling, not a
        bug.
      </p>
      <p>
        Adding to the ambiguity is a relatively large cast of characters, given
        the setting. The beauty of having so many characters, many with similar
        characteristics, is that it makes it difficult to recall who to latch
        on to as things spin out of control. This time in particular I noticed
        how many characters would simply be missing during key scenes, like
        when Windows has the shotgun wrestled away from him. Amazing how many
        of them there are, and they all feel fully realized.
      </p>
      <h2 id="blue-and-red">Blue and Red</h2>
      <p>
        Maybe the silly computer animation of cells was meant to tell us more
        than I previously gave it credit for. During the cell simulation
        sequence, I noted that the intruder cell is depicted as red and the dog
        cell as blue. In most movies with similar simulations, as cells become
        infected they&apos;d turn into the color of the intruding cell, but here
        the resulting host cell is indistinguishable from the dog cell: blue.
        It doesn&apos;t replace what&apos;s there, it&apos;s a parasite. In
        this film, it isn&apos;t as simple as blue being good and red being
        bad. It&apos;s ambiguous.
      </p>
      <p>
        <Edited>
          Temperature is a key measure these characters are tracking, too. Blue
          is cold, and the cold is lethal. Red is heat, and heat is both
          lifesaving and dangerous. When the screen goes all blue and red, it
          means the tension is high, because that&apos;s the color range
          created by flares in the cold: they&apos;re outside, in some kind of
          danger.
        </Edited>
      </p>
      <p>
        Perhaps more terrifying a thought than not knowing if someone else is a
        monster is not knowing if oneself is a monster.
      </p>
      <h2 id="other-notes">Other Notes</h2>
      <ul>
        <li>
          As good a mystery film as it is a horror film, and incredibly well
          paced. I don&apos;t think we get another film that builds momentum
          from start to finish like this until Fury Road.
        </li>
        <li>
          A full-on alien spaceship is incidental to the story. They&apos;re
          dealing with the fallout of the fallout.
        </li>
        <li>
          So cool that, because it&apos;s a mimic, we see all this
          universe&apos;s ideas of space creatures reflected in its different
          forms, combined with the ones we know (human, dog).
        </li>
        <li>
          Blair: &ldquo;Watch Clark. It ain&apos;t Fuchs.&rdquo;{" "}
          <Edited>Fuchs goes next, and Clark&apos;s not the thing.</Edited>{" "}
          Half good advice.
        </li>
        <li>They&apos;re not Swedish, Mac. They&apos;re Norwegian.</li>
        <li>
          Playing a bunch of Among Us <Edited>in 2021</Edited> definitely
          enhanced the viewing experience.
        </li>
        <li>It&apos;s a nesting doll.</li>
      </ul>
      <ProvenanceKey source="my notes and Letterboxd reviews, October 2021 to May 2026" />
    </BlogPage>
  );
}
