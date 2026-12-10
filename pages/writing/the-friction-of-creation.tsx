import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-10-30",
  summary:
    "There's something to the friction of creation generating beauty.",
  tags: ["ai", "film"],
  title: "The Friction of Creation",
};

export default function TheFrictionOfCreation(): ReactNode {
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
        I do think there&apos;s something to the friction of creation
        generating beauty.
      </p>
      <p>
        I guess I was circling a theory about this when thinking about Studio
        Ghibli films, and animated films in general, and how their hit rate
        seems to be much higher than live-action.{" "}
        <Added>Animation is slow. Every frame takes time and hands.</Added> The
        fact that so much passive thinking is allowed to occur during the churn
        of creation, <Edited>and</Edited> that it feeds back into the result,
        is maybe <Edited>most</Edited> of what makes them as valuable as they
        are.
      </p>
      <p>
        And that is what&apos;s removed with AI-generated content. Although it
        doesn&apos;t have to be, it totally is at this time.
      </p>
      <ProvenanceKey source="my messages, October 30, 2026" />
    </BlogPage>
  );
}
