import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-11-21",
  summary:
    "Kinta's story is one of fate: a series of self-sustaining chain reactions that lead to an explosive, fractal collapse.",
  tags: ["film"],
  title: "Pigs and Battleships Is Of the Time and Out of Time",
};

export default function PigsAndBattleships(): ReactNode {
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
        Sorry, I&apos;m a real sucker for allegory. In Shohei Imamura&apos;s
        Pigs and Battleships, Kinta&apos;s story is one of fate. His life is a
        series of self-sustaining chain reactions that inevitably lead to an
        explosive, fractal collapse.
      </p>
      <p>
        When <Edited>Kinta, the young gangster,</Edited> first appeared
        on-screen, I was immediately taken aback by his aesthetic and demeanor.
        He feels like a transplant from the future. Thanks to how fashion cycles
        through history, Kinta both looks and acts like a modern man. He feels
        simultaneously of the time and out of time, just like the film itself,
        which feels incredibly modern in both theme and content. You don&apos;t
        expect to see half these things in a &apos;60s film. Another layer added
        to the fractal.
      </p>
      <p>
        What an interesting setting this all is, too, with the mysterious base
        we never see.{" "}
        <Edited>It&apos;s Goodfellas-esque, a gangster movie where</Edited>{" "}
        bodies get dropped on the bodies of dead pigs.
      </p>
      <p>
        I currently consider it the best film I watched this month, despite
        watching a lot of incredible films in November. Time has treated this
        film well.
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, November 2024" />
    </BlogPage>
  );
}
