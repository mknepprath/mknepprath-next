import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-03-27",
  summary:
    "I built a 3D city out of my Obsidian vault.",
  title: "My Notes as a City",
};

export default function MyNotesAsACity(): ReactNode {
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
        <Added>I built a 3D city out of my Obsidian vault.</Added>
      </p>
      <p>
        <Edited>The goal: use</Edited> my notes as a seed, like a Minecraft
        seed, to build a map that remains consistent on every load, but
        grows/changes only as I add more notes or update them.
      </p>
      <p>
        I built it as an Obsidian plugin so I could put it on my work computer
        too and see that city&hellip; and publish the plugin.
      </p>
      <p>
        Although I suppose having it map to the actual city I live in may
        be&hellip; even cooler&hellip; and more useful. Hmmmm.
      </p>
      <ProvenanceKey source="my messages, March 26–27, 2026" />
    </BlogPage>
  );
}
