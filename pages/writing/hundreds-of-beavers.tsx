import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-02-04",
  summary:
    "A parable about learning, trial and error, and the myths we tell about things we don't understand. Also, beavers.",
  tags: ["film"],
  title: "Hundreds of Beavers Has a Surprising Amount to Say",
};

export default function HundredsOfBeavers(): ReactNode {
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
        I feel like Hundreds of Beavers has a surprising amount to say:
        it&apos;s a parable about learning, trial and error, and the myths we
        tell about things we don&apos;t understand. Both sides are creating
        myths about the other.
      </p>
      <p>
        This may be the best video game adaptation in existence. The most video
        game-y thing about this film is its deep commitment to its own
        completely ludicrous internal logic. I can&apos;t help but respect it
        more with each viewing. I was worried that the middle part would feel
        slow and repetitive upon a second viewing, but no, it&apos;s great. The
        scene with the rabbit footprints is a stroke of genius. Better every
        time, truly.
      </p>
      <p>
        <Edited>I first saw it at the Cleveland Cinematheque.</Edited>{" "}
        Congratulations to all involved for saving silent cinema! It delivers on
        every level, and the tour experience with the cast and characters
        present rocked. You haven&apos;t lived until you&apos;ve had Cheslik
        scream at you about stop-motion. The director screamed some pretty
        interesting insights at us, btw. At one point he said something like
        indie movies are now bands, referencing the fact they&apos;re on tour
        driving around in a van and had a merch table and all that. My most
        prized signed artifact now is my Hundreds of Beavers poster.
      </p>
      <p>
        <Edited>The best review came from</Edited> my 10-year-old: &ldquo;I
        loved it, five stars. It&apos;s just so epic, so many laughs. Many, many
        laughs. I think it was really good because it wasn&apos;t made by a
        giant company. It shows some inspiration that people can do a lot with
        what they have.&rdquo;
      </p>
      <ProvenanceKey source="my notes, Letterboxd reviews and messages, January 2024 to August 2026" />
    </BlogPage>
  );
}
