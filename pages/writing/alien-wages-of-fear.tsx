import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-04-13",
  summary:
    "Deadly cargo hauled for The Company by an economically-trapped crew deemed expendable, of lesser value than the cargo itself.",
  tags: ["film"],
  title: "Alien Is The Wages of Fear in Space",
};

export default function AlienWagesOfFear(): ReactNode {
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
        Just watched The Wages of Fear for the first time, and man, is there a
        lot of that in Alien! Deadly cargo being hauled for The Company by an
        economically-trapped crew deemed expendable, of lesser value than the
        cargo itself. Truckers, basically. Space truckers.
      </p>
      <p>
        The halfway point is after the chest burster scene, before the weapons
        are splayed out on the table for the hunt, during a brief cut to the
        Nostromo meandering through space, unchanged. Yet everything has
        changed. When Dallas<Edited>, the captain,</Edited> goes, anything goes.
      </p>
      <p>
        At the beginning, <Edited>Ash, the science officer,</Edited> picks up
        the big container of milk at the dining table. Is that his special
        synth milk? What would happen if anyone else tried to drink it?
      </p>
      <p>
        Timeline-wise, this would map perfectly onto Carpenter’s trajectory:
        Dark Star, Halloween, then this. Crazy how Carpenter’s career, brief as
        it was at this point, was building up to a film like this, and then
        Ridley just made it. And people liked it?{" "}
        <Edited>
          When Carpenter did get around to making his equivalent project, The
          Thing, it was roundly rejected, despite how similar they really are.
        </Edited>
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, December 2022 and April 2026" />
    </BlogPage>
  );
}
