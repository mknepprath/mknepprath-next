import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-10-23",
  summary:
    "My favorite film, my most-watched film, and a key to the language of cinema.",
  tags: ["film"],
  title: "Sherlock, Jr. at 100",
};

export default function SherlockJr(): ReactNode {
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
        <Edited>Buster Keaton&apos;s Sherlock Jr. is</Edited> a film made for
        film nerds before film nerds existed. The comedy here is timeless. The
        tricks they pull would be considered fun and inventive <i>today</i>, let
        alone nearly one hundred years ago.
      </p>
      <p>
        Keaton defined a language of cinema, and in doing so became a key that
        unlocks the code of films that <Edited>came after him</Edited>. He
        didn&apos;t set out to define this key as a key, but looking back at the
        variety of films I&apos;ve loved, I didn&apos;t see the connection, but
        there was one. <Edited>Jackie</Edited> Chan, Mission: Impossible, etc.
      </p>
      <p>
        I&apos;ve watched Buster Keaton so much that I assume everyone else
        knows him, and they definitely do not. We&apos;ve become the annoying
        family that forces visiting friends and family to watch Keaton movies
        with us. No regrets. It&apos;s 45 minutes long, and it definitely has
        the familiar jokes. The pool scene in particular.{" "}
        <Edited>At the Cleveland Cinematheque, I</Edited> enjoyed hearing
        someone behind me go, &ldquo;&hellip;what,&rdquo; when Buster jumped
        through a man&apos;s chest.
      </p>
      <p>
        <Added>And it keeps giving back on rewatches.</Added> At the exact
        midpoint, that&apos;s when we zoom in and enter the screen within the
        screen. The equivalent framing at the end is so cool: from theater
        screen to projection box window.
      </p>
      <p>
        Took me nearly a dozen viewings to realize Gillette is the theatre
        manager from the beginning. Gillette, who constantly wears fake
        mustaches just like Buster did in their first scene together, is now a
        helpful sidekick rather than a demanding boss. In his fantasy, he gets
        to command him. <Edited>Even the fantasy&apos;s Sherlock</Edited> makes
        silly mistakes. He&apos;s still Buster.
      </p>
      <p>
        <Edited>
          And so many great little gags. He hands his love interest the
          magnifying glass to inspect her ring. The butler may legit be the
          funniest character in this, aside from Buster. All the title cards are
          bangers:
        </Edited>
      </p>
      <blockquote>
        <p>
          &ldquo;That&apos;s a detective. When he&apos;s dead I&apos;ll put you
          in there.&rdquo;
        </p>
      </blockquote>
      <p>
        <Edited>The film-nerd stuff goes all the way to</Edited> the posters out
        front. Part of Sherlock Jr. takes place in front of a movie theater, and
        I found the movies that have posters there. Sherlock Jr. came out in the
        first half of &apos;24, so these are likely films that were actually
        playing while they shot it.
      </p>
      <p>
        <Edited>Six posters are identifiable</Edited>: Mud and Sand, The Fog, A
        Wife&apos;s Romance, Strangers of the Night, Rouged Lips and
        Scaramouche. All <Edited>are</Edited> for Metro Pictures films. This was
        before the Paramount decision, so Metro Pictures could dictate that this
        theater only play their films. There is also a signed portrait that
        reads, &ldquo;Cordially Mary Pickford.&rdquo;{" "}
        <Edited>
          Three more posters to the right of the entryway are hard to make out.
        </Edited>{" "}
        I added A Wife&apos;s Romance (1923) to Letterboxd so I could{" "}
        <a href="https://letterboxd.com/mknepprath/list/films-in-sherlock-jr/">
          <Edited>list them all</Edited>
        </a>
        .
      </p>
      <p>
        Per the dated receipt at the beginning, the events of Sherlock Jr. take
        place on 10/23/1924, <Edited>so I&apos;ve declared</Edited> October 23
        to be Buster Keaton Day.{" "}
        <Added>On the first one, its centennial,</Added> Sherlock Jr. became the
        film I&apos;ve seen the most times in a single day. Happy 100 years to a
        legend. Watch some Buster Keaton!
      </p>
      <ProvenanceKey source="my notes, Letterboxd and messages, May 2023 to March 2026" />
    </BlogPage>
  );
}
