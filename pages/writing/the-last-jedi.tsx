import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-08-26",
  summary:
    "Not content with rehashing old Star Wars lore, The Last Jedi digs into the real cost of war.",
  tags: ["film"],
  title: "The Last Jedi Grapples With Star Wars",
};

export default function TheLastJedi(): ReactNode {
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
        Not content with just rehashing old Star Wars lore like The Force
        Awakens, The Last Jedi grapples with the material and digs into the real
        cost of war: the sacrifices and strategies needed to keep the rebellion
        alive. The salt-crusted battlefield, harkening back to Hoth but visibly
        bleeding, is some immediately iconic imagery that evokes these themes.
        A rebellion literally being snuffed out, and the strategy and sacrifice
        required to prevent that. The cost and benefactors of a Star{" "}
        <i>War</i>.
      </p>
      <p>
        Luke tossing the lightsaber is hilarious, yet also rife with meaning: a
        rejection of the ideology of Star Wars past to do something new. I
        wouldn’t be surprised if Abrams took that personally, considering he
        did the literal handoff! “That was a cheap move” plays as meta
        commentary too.
      </p>
      <p>
        Rian thought outside of Star Wars lore to put this together.
        Conversations from different scenes interconnect. A line of parental
        figures betray <Edited>Ben Solo</Edited>. The Last Jedi is one of the
        best Star Wars films, completely failed by the sequel. It would be seen
        that way more commonly if Abrams hadn’t bent over backwards to undo all
        the cool ideas Johnson had.
      </p>
      <p>
        If you’re more focused on nitpicking “plot holes” CinemaSins-style, I
        don’t know what to tell you. Rian had a vision, and I say let him cook.
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, August 2024 to April 2025" />
    </BlogPage>
  );
}
