import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-11-10",
  summary:
    "Adobe had a shot with the Figma acquisition. It would have meant rebuilding everything around Figma.",
  title: "Adobe's Figma Moment",
};

export default function AdobesFigmaMoment(): ReactNode {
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
        <Added>Adobe and Disney announced an alliance this week.</Added> Were
        they already using Premiere, or are they going to be forced to adopt it
        now?
      </p>
      <p>
        <Added>
          A friend who goes to NAB says Adobe&apos;s booth keeps getting smaller
          next to DaVinci Resolve&apos;s.
        </Added>{" "}
        And yet they won&apos;t take that as a wake-up call. They did have a
        shot with the Figma acquisition, but they would&apos;ve had to
        basically make Figma the premiere product and rebuild everything else.
      </p>
      <h2 id="how-figma-won">How Figma Won</h2>
      <p>
        There was an app called Sketch that was about to eat Adobe&apos;s lunch,
        but then Figma blasted past them by going full web native without any
        performance hit. <Edited>It</Edited> added &ldquo;multiplayer,&rdquo;
        where a bunch of people can be working in the same file at the same
        time, which made collaboration 100x easier. I was so embedded in the
        design/tech space that I did know the winners and losers pretty dang
        early.
      </p>
      <p>
        <Added>
          That&apos;s also why I don&apos;t buy the idea that a small team can
          knock Figma off with AI.
        </Added>{" "}
        There&apos;s so much verified, battle-tested technical knowledge baked
        into Figma. Having been building things with Claude for a bit now, no
        way did Anthropic build a whole Figma clone with a team that small.
        They built something that could minimally pass for one.
      </p>
      <ProvenanceKey source="my messages, February 4, April 27 and November 10, 2026" />
    </BlogPage>
  );
}
