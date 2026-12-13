import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-10-31",
  summary:
    "Working through the horror films on my watchlist unexpectedly turned into an archaeological study of the MCU's origins.",
  tags: ["film"],
  title: "Slither Is Proto-MCU",
};

export default function SlitherProtoMcu(): ReactNode {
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
        Suddenly, Edgar Wright’s connection to Marvel makes a ton of sense. My
        current project of working through the horror films on my watchlist
        has unexpectedly turned into an archaeological study of the MCU’s
        origins. Just as Deep Rising connected all of James Cameron’s films to
        the MCU for me, Slither feels blatantly Edgar Wright-inspired while also
        being 100% proto-MCU. Of course, it helps that James Gunn joined the MCU
        and nearly remade this in Guardians of the Galaxy Vol. 2, but tonally,
        the universe already owed a lot to quip-a-minute hero films like
        Slither and The Mummy.
      </p>
      <p>
        Love that this is a full-on sci-fi horror comedy, totally Gunn. Kind of
        The Thing-ish, big mutant tentacle monster sliding around. Then
        there’s the zombie movie. What’s it called when a sci-fi film goes
        zombie? Every movie we get with <Edited>Nathan Fillion</Edited> in the
        leading role is a treasure.
      </p>
      <p>
        Gunn is definitely riffing on Wright. Man, it makes so much sense that
        they had Wright on board <Edited>for Ant-Man</Edited>.
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, October and November 2024" />
    </BlogPage>
  );
}
