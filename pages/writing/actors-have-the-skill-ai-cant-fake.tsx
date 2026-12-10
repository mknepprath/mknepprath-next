import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: false,
  publishedAt: "2026-11-30",
  summary:
    "Acting is the one skill in film the people pushing AI video can't even simulate.",
  tags: ["ai", "film"],
  title: "Actors Have the Skill AI Can't Fake",
};

export default function ActorsHaveTheSkill(): ReactNode {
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
        I feel like professional actors have to be the most frustrated with
        AI video, because <Edited>acting is</Edited> the main skill in film that
        these technically minded folks are lacking, to the point where they
        can&apos;t even simulate it.
      </p>
      <p>
        <Added>
          A generated shot can look convincing. A generated set can look
          convincing. The performance is where it falls apart, and it&apos;s
          not a new problem. Asked whether the trouble was AI only, my
          question back was:
        </Added>{" "}
        <Edited>Or</Edited> CGI humans as well? Like in the somewhat more recent
        Star Wars.
      </p>
      <ProvenanceKey source="my messages, November 30 and December 5, 2026" />
    </BlogPage>
  );
}
