import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-10-06",
  summary:
    "FireRed with the Legends: Z-A battle system hacked in.",
  tags: ["ai"],
  title: "Prestige Red: Building a FireRed Romhack with Claude",
};

export default function PrestigeRed(): ReactNode {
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
        <Added>My brother Brian and I got the itch to make our own Pokémon romhacks.</Added>{" "}
        I&apos;m adding all the Z-A game mechanics to <Edited>mine</Edited>,
        like live on-map battling. <Edited>I&apos;m</Edited> calling it
        Prestige Red.
      </p>
      <h2 id="what-it-does">What It Does</h2>
      <p>
        The pace feels so much better this way, <Edited>in my opinion</Edited>.
        Some wild Pokémon are aggressive and will attack your Pokémon and YOU as
        you&apos;re going by. You can get swarmed, you can throw Poké Balls at
        any of them at any time&hellip; moves are on a cooldown system.
      </p>
      <p>
        <Edited>I&apos;m</Edited> adding a challenge card system like Z-A, where
        you need to complete them to rank up before challenging gym leaders.
        Evolving and learning moves happen outside of combat, since you can level
        up at any time (also a Z-A thing). And I just made it so if you talk to
        the nurse when you&apos;ve already healed, it doesn&apos;t go through
        the whole loop again. Which was something they added in Z-A.
      </p>
      <p>
        <Added>There&apos;s more in there: sneak attacks from behind,</Added>{" "}
        <Edited>and boss fights for Articuno, Zapdos, Moltres and Mewtwo</Edited>{" "}
        <Added>with phased HP bars.</Added>
      </p>
      <h2 id="how-its-built">How It&apos;s Built</h2>
      <p>
        <Edited>It&apos;s</Edited> a C version of the game that compiles to
        .gba, so I&apos;m able to play it in the Delta emulator on my phone.
        I&apos;m trying to just stick to pre-existing components that I&apos;ll
        reuse, so it all looks native. I got sprites from Emerald for walk
        animations, etc.
      </p>
      <p>
        I&apos;m also taking live notes as I play, and told Claude to check them
        off as they&apos;re addressed, because I take my notes in Obsidian, so
        it&apos;s just directly accessible to Claude. <Edited>It&apos;s</Edited>{" "}
        kinda nice to be able to take notes on the bugs I&apos;m finding while
        playing, then come back to the note later and they&apos;re already
        checked off as fixed without my prompting.
      </p>
      <p>
        Claude is doing testing and grabbing screenshots and stitching them
        together for me to review. <Added>It built itself a test bench, in its words:</Added>
      </p>
      <blockquote>
        <p>
          a &ldquo;move lab&rdquo; that calls effect functions directly and logs
          passed checks, and a Ditto fight to visually verify transform
        </p>
      </blockquote>
      <p>
        <Added>It also turned up bugs in how the original game is wired:</Added>
      </p>
      <blockquote>
        <p>
          Found both bugs: the sprite shows Oak because the lab rival battle
          never records the actual opponent, and the name shows
          &ldquo;TERRY&rdquo; because the arena skips the rival name
          substitution vanilla does in battle_message.c.
        </p>
      </blockquote>
      <h2 id="limits">Limits</h2>
      <p>
        Outside of performance limitations, the other limit I&apos;m bumping
        into is how many buttons are available to do things.{" "}
        <Edited>I&apos;m</Edited> leaning hard on R+[other button] to add
        secondary actions, which doesn&apos;t seem great.
      </p>
      <p>
        <Edited>I&apos;ve</Edited> burned so many tokens on this, and it&apos;s
        still not quite there. <Edited>But my son is</Edited> playing it, and
        he&apos;s having an absolute BLAST.
      </p>
      <ProvenanceKey source="my messages, October 4–8, 2026" />
    </BlogPage>
  );
}
