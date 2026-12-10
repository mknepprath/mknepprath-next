import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-10-06",
  summary:
    "Game Freak isn't getting enough appreciation for how much it's messing with the formula.",
  title: "Game Freak Is Quietly Breaking the Formula",
};

export default function GameFreakFormula(): ReactNode {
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
        I&apos;m not sure Game Freak is getting enough appreciation for how much
        they&apos;re messing with the formula in their last few games.
      </p>
      <p>
        Granted, Scarlet/Violet was pretty rough. But <Edited>there were</Edited>{" "}
        some great new ideas in there nonetheless. Scarlet/Violet has the
        outpost. Z-A has, like, open bodega shops. So you don&apos;t have to do
        a whole transition into a building in either case.
      </p>
      <h2 id="legends-z-a">Legends: Z-A</h2>
      <p>
        <Edited>In Z-A it&apos;s</Edited> easy to swap Pokémon, run away, throw
        a ball in a way that finally feels natural and isn&apos;t a full mode
        switch from normal play. When you&apos;re in a situation where
        you&apos;re juggling multiple wild Pokémon attacking you, trying to catch
        one, and if your mon faints they start attacking you, it all starts to
        feel like the dream experience from watching early episodes of the
        show.
      </p>
      <p>
        There&apos;s a real advantage to having all four move spots used beyond
        having more options. It&apos;s a cooldown system, so you can do more
        moves faster. It may be the one Pokémon game where battling is the
        highlight rather than an interruption. <Edited>And I</Edited> love that
        it gives a lot of different Pokémon special story moments, so you can
        have them in your team and it feels a bit more special.
      </p>
      <p>
        <Edited>Z-A</Edited> did not fix <Edited>everything</Edited>. For story
        stuff, <Edited>it&apos;s the same</Edited>, but for normal game action
        they made it much more passive. Tutorial stuff is still crap. They have
        entire cutscenes for things that should be just, like, &ldquo;push X to
        do Y now&rdquo; in the moment.
      </p>
      <p>
        <Added>So when another game borrows from Legends: Arceus,</Added> why
        copy Arceus when Z-A is right there? The mechanics are so much worse.
      </p>
      <ProvenanceKey source="my messages, October 2025 to October 2026" />
    </BlogPage>
  );
}
