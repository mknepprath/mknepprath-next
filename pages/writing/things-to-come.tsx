import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-12-04",
  summary:
    "In Things to Come, Cabal and Wings Over the World stand in as well-meaning versions of Tarkin and the Empire.",
  tags: ["film"],
  title: "Things to Come Is Bizarro Star Wars",
};

export default function ThingsToCome(): ReactNode {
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
        At one point Things to Come felt like bizarro Star Wars, with Cabal and
        Wings Over the World standing in as well-meaning versions of Tarkin and
        the Empire. I believe they even refer to the “rebels,” which they
        incapacitate in order to move humanity forward.{" "}
        <Edited>The rebellion is run by a small tyrant.</Edited>
      </p>
      <blockquote>
        <p>
          “We have to put the world in order. This is how I conceive our plan
          of operations. First a roundup of brigands—that last dismal vestige
          of ancient predatory soldiering... the last would-be conquerors. And
          at last, Wings Over the World and the new world begins.”
        </p>
      </blockquote>
      <p>
        2036! Awesome, 100 years in the future. Long moving walkways for public
        transportation, a wrist device, giant hologram tech, flat TVs. “Radio is
        everywhere, this modern world is full of voices.” They thought it would
        take a lot longer to go to space than it did. They had planes, though.
        Not even go to the moon; go around the moon.
      </p>
      <p>
        The moon mission is human sacrifice. Our progress didn’t end pain and
        suffering; it made it more worthwhile.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, December 2024" />
    </BlogPage>
  );
}
