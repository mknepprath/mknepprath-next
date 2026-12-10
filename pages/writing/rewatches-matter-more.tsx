import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-06-03",
  summary:
    "It's infinitely more valuable for a film to hold up to rewatches than whatever the first viewing experience is.",
  tags: ["film"],
  title: "Rewatches Matter More",
};

export default function RewatchesMatterMore(): ReactNode {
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
        <Edited>In my opinion, it&apos;s</Edited> infinitely more valuable for
        a film to hold up to rewatches than whatever the first viewing
        experience is.
      </p>
      <p>
        <Added>Take Furiosa.</Added> It was very different from Fury Road, and
        my brain didn&apos;t like that. I really think I&apos;ll be able to
        watch it without any baggage the second time around. Then I&apos;ll be
        able to watch them consecutively for the ultimate experience.
      </p>
      <p>
        <Added>It works the other way, too.</Added> Age of Ultron is verging on
        comfort watch and may end up being a favorite to just put on. And some
        movies I finish and like, <Edited>and then</Edited> I&apos;m realizing
        things while thinking about it after that make me like it 10x more.
      </p>
      <ProvenanceKey source="my messages, June 3, 2024 to September 5, 2025" />
    </BlogPage>
  );
}
