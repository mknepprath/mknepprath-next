import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-07-02",
  summary:
    "Only Yesterday's watercolor backdrops, and why animation isn't a genre.",
  tags: ["film"],
  title: "Live Action Is Automated Animation",
};

export default function OnlyYesterday(): ReactNode {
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
        The beautiful watercolor backdrops in <Edited>Only Yesterday</Edited>{" "}
        made me reflect on how much effort is required to create these 2D
        animated films and how unjust it is that animated films are almost
        always excluded from the Best Picture category at the Academy Awards.
      </p>
      <p>
        Animation isn’t a genre; it isn’t inferior. Films like The Boy and the
        Heron and the Spider-Verse series stand toe-to-toe with the nominees of
        their respective years, easily.
      </p>
      <p>
        Isn’t live-action film essentially automated animation, removing the
        necessity to consider each individual frame during execution?
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, July 2024" />
    </BlogPage>
  );
}
