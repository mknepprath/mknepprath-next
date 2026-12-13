import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-05-12",
  summary:
    "Watching Yojimbo play the gangs off of each other, knowing exactly which threads to pull at any particular moment.",
  tags: ["film"],
  title: "Yojimbo Has Trickster God Energy",
};

export default function Yojimbo(): ReactNode {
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
        It’s incredibly satisfying watching <Edited>Mifune’s ronin</Edited>{" "}
        play the gangs off of each other, knowing exactly which threads to pull
        at any particular moment. Real trickster god energy. The run-through of
        the town is genius.
      </p>
      <blockquote>
        <p>
          “I’m not giving up yet. There’s a bunch of guys I have to kill
          first!”
        </p>
      </blockquote>
      <p>
        So many great lines in this one. I loved the tavern keeper and coffin
        maker as well. They were basically his shoulder angels. And when their
        moods change in a surprise reversal towards the end… great gag!
      </p>
      <p>
        Ummm, is every Kurosawa film going to be a five-star experience for me
        upon rewatch? Put it on despite my son’s protests and he was locked in
        within five minutes.
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, August 2022 and May 2024" />
    </BlogPage>
  );
}
