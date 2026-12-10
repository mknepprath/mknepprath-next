import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-11-06",
  summary:
    "The sepiafication of all generated software is happening right now.",
  tags: ["ai"],
  title: "The Sepiafication of Generated Software",
};

export default function SepiaficationOfGeneratedSoftware(): ReactNode {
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
        The sepiafication of all generated software is happening right now.
      </p>
      <p>
        <Added>
          My brother made the point that rarity is a big part of what makes art
          good. Once you&apos;ve seen 10,000 sepia-tone images, they suck, and
          baking the filter into every camera changed what it meant.
        </Added>{" "}
        The metaphor strengthens. <Added>Did those filters raise the quality of
        the average photo?</Added> No, even with all the fancy new pre-baked
        filters and ML fine-tuning, etc., etc., baked in. But I won&apos;t deny
        there&apos;s more of it.
      </p>
      <h2 id="rough-vs-cut">Rough vs. Cut</h2>
      <p>
        The value of a diamond is increased by its refinement. Right now people
        are dumping a bunch of rough on the timeline.
      </p>
      <p>
        <Added>
          His counterargument is that taste won&apos;t matter, that it&apos;s
          already engineered through focus groups and brute force.
        </Added>{" "}
        In my experience, this is cope for those with no taste. They get all the
        fancy tools and become a turd assembly line, because they have no inner
        ideal to aspire to. <Edited>The result isn&apos;t adhering to</Edited>{" "}
        an inner ideal, only to <Edited>what already exists</Edited>.
      </p>
      <h2 id="a-faster-horse">A Faster Horse</h2>
      <p>
        <Edited>Market fit is</Edited> adhering to <Edited>an</Edited> existing
        standard. When I&apos;m thinking of taste, I&apos;m thinking about
        discernment and having a vision for what&apos;s coming next. AI can only
        generate a faster horse. If that.
      </p>
      <p>
        In case the quote is not known to all, from Ford: &ldquo;If I had asked
        my customers what they wanted, they would have said a faster
        horse.&rdquo;
      </p>
      <p>
        <Edited>It&apos;s</Edited> all derivative. I
        vehemently disagree with <Edited>the</Edited> take that taste might one
        day not be necessary. Therein lies the value.
      </p>
      <ProvenanceKey source="my messages and notes, November 6, 2026" />
    </BlogPage>
  );
}
