import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-04-14",
  summary:
    "Caroline and Oliver spiral around each other with a centrifugal force that pushes them beyond themselves even as they grow closer.",
  tags: ["film"],
  title: "Carolina Caroline Has a Centrifugal Force",
};

export default function CarolinaCaroline(): ReactNode {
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
        Romance creates a simmering, shimmering tension as{" "}
        <Edited>Samara Weaving’s</Edited> Caroline and Oliver spiral around each
        other; they have a centrifugal force that pushes them beyond themselves
        even as they grow closer to each other.
      </p>
      <p>
        <Edited>
          Their dynamic is a good person pretending to be bad meeting a bad
          person pretending to be good, and it gave me constant anxiety.
        </Edited>{" "}
        You worry that it’s just her. The pain is felt, not cartoonish in any
        way.
      </p>
      <p>
        Transgressive in that it repeatedly does the opposite of what this type
        of film is expected to do. No real karma, no catharsis, no justice.
        Romantic love is the rock they return to. And in this movie, that’s
        enough. Perhaps the most destabilizing fact for her for the future was
        that his love was real.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, April 2026" />
    </BlogPage>
  );
}
