import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-12-07",
  summary:
    "Genre is about mood, not hard Christmas metrics.",
  tags: ["film"],
  title: "Is It a Christmas Movie?",
};

export default function IsItAChristmasMovie(): ReactNode {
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
        <Added>Every December, someone draws a hard line.</Added>{" "}
        <Edited>They want</Edited> to make a pedantic argument for a line where
        certain movies fall on one side or the other based on hard Christmas
        metrics. Whereas I think most are down for it to be more mood or
        vibes-based. I think people typically talk about movies in the latter
        way, since genre classifications are so porous in general.
      </p>
      <h2 id="the-case">The Case for <Added>Die Hard</Added></h2>
      <p>
        <Edited>Even the skeptic</Edited> says &ldquo;all the Christmas
        stuff,&rdquo; conceding that it&apos;s drenched in Christmas imagery.
        Aren&apos;t they all there for an office holiday party? That
        doesn&apos;t typically happen for other holidays. And the plot 100%
        hinges on it, because he&apos;s banking on the spirit of the holidays
        backing up his plan. He shows up with a gift!
      </p>
      <h2 id="genres-stack">Genres Stack</h2>
      <p>
        Shaun of the Dead is horror in theme but comedy in tone, therefore
        horror/comedy. There&apos;s a pedantic argument for it not being
        horror, but that&apos;s no fun.
      </p>
      <p>
        <Added>One last tip if you ask an LLM to settle it:</Added> you have to
        ask without mentioning Christmas, otherwise you&apos;re priming it to
        answer in that way.
      </p>
      <ProvenanceKey source="my messages, December 7, 2025" />
    </BlogPage>
  );
}
