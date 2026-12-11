import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-10-31",
  summary:
    "Counterfeit money, counterfeit ghosts, and Keaton being deeply nerdy about film.",
  tags: ["film"],
  title: "The Haunted House Is a Precursor to Sherlock Jr.",
};

export default function TheHauntedHouse(): ReactNode {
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
        For some reason I&apos;ve always found this one of the most confusing
        <Edited>Keaton shorts</Edited>, and it may just be due to the skeletons who build the
        man. <Edited>What is that doing in there, and who is that man?</Edited>
      </p>
      <p>
        I&apos;m not surprised to see that the titular haunted house portion
        gets less love than the rest of the film (myself not excluded). I
        attribute that to it being an early example of a reference not aging
        particularly well, since it seems to assume some knowledge of the stage
        renditions of Faust at the time (I&apos;ve only seen Murnau&apos;s 1926
        film rendition). An American version came out in 1921, the same year,
        that is now lost.
      </p>
      <p>
        But! After forcing myself to dwell on it a bit, I find that this may be
        yet another case of Keaton being thoughtful and deeply nerdy about film.
      </p>
      <h2 id="counterfeit">Counterfeit</h2>
      <p>
        The highlight of this film is in the bank, where a perpetual glue-based
        incident churns through gobs of cash, to the point where my son
        exclaimed, &ldquo;They must have lost so much money making this
        movie!&rdquo; A reasonable thought, given film&apos;s ability to
        collapse illusion into reality. &ldquo;Suspension of disbelief,&rdquo;
        as it&apos;s said.
      </p>
      <p>
        But! It&apos;s unlikely that any of that money was actually lost,
        right? Given a certain level of visual fidelity, backed by the actors
        performing the appropriate desire for it, you just&hellip; buy it. Even
        when the film itself introduces the concept of counterfeit money right
        up front, potentially priming the audience to consider the dissonance
        therein. Or, perhaps, lulling them further into the illusion. The
        counterfeit money puts the lie to the film by stating the truth of it.
      </p>
      <p>
        And so we consider the haunted house full of counterfeit ghosts. Just
        as with the money, Keaton seems to be suggesting that the supernatural
        can be made real with film. The use of Faust ties it to Keaton&apos;s
        own history on the stage and his evolution onto the screen. He&apos;s
        saying: here, it&apos;s real. He proves the power of film by displaying
        impossible tricks, like the gluing together of body parts into a
        living, breathing man (glue, again!). People who say this isn&apos;t
        supernatural, explain the human man being put together piece by piece.
      </p>
      <h2 id="a-precursor">A Precursor</h2>
      <p>
        All this to say, The Haunted House may be the ultimate precursor to
        Sherlock Jr., as the closest of his shorts to hitting the same themes
        and framing. Think: Buster is knocked out and enters the story of Faust
        himself, just as he falls asleep and enters a film in Sherlock Jr.!
      </p>
      <p>
        The illusion isn&apos;t full, though, so maybe that cuts against it a
        bit. <Added>Either way,</Added> the staircase gag punchline puts this
        over many of Keaton&apos;s earlier shorts.{" "}
        <Edited>
          Then the ending has a staircase to heaven that becomes a slide, just
          like in the house.
        </Edited>
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, October 2022 to October 2026" />
    </BlogPage>
  );
}
