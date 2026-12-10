import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: false,
  publishedAt: "2026-12-04",
  summary:
    "Three feature ideas from the group chat that plays with lily dex.",
  title: "lily dex Dev Log: Requests from the Pokémon GO Group",
};

export default function LilyDexRequests(): ReactNode {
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
        <Added>
          A few feature ideas have come out of the Pokémon GO group chat.
        </Added>
      </p>
      <h2 id="player-level">Player Level from XP</h2>
      <p>
        <Edited>It&apos;s</Edited> kind of hidden. I&apos;d have to capture the
        player&apos;s level to math it out, which would be one more thing to
        manually update&hellip; I could do that, though.
      </p>
      <h2 id="custom-backgrounds">Custom Backgrounds</h2>
      <p>
        <Edited>We&apos;ve talked about</Edited> how custom backgrounds should
        show up behind your profile.
      </p>
      <h2 id="one-per-player">One-per-Player Pokémon</h2>
      <p>
        <Added>Someone asked if there&apos;s a way to search for them.</Added>{" "}
        I don&apos;t think there&apos;s an official list, actually. Zarude
        might be one.
      </p>
      <ProvenanceKey source="my messages, November 14 to December 4, 2026" />
    </BlogPage>
  );
}
