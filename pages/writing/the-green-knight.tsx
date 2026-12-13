import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-03-06",
  summary:
    "The Green Knight's chapter headings complete the title card, so the last one reads The Green Knight and… the Green Knight.",
  tags: ["film"],
  title: "The Green Knight and… the Green Knight",
};

export default function TheGreenKnight(): ReactNode {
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
        All the chapter headings in The Green Knight are completions of the
        title card, which means the last one in its entirety is, “The Green
        Knight and… the Green Knight.”
      </p>
      <blockquote>
        <p>“Why greatness? Why is goodness not enough?”</p>
      </blockquote>
      <p>
        The marketing made this seem like it’d be fantasy horror-esque.
        Instead, it’s a wonderful meditative piece about legacy and legend. A
        beautiful artificiality. It starts with someone else’s story in the
        background. <Edited>Gawain</Edited> has no tales to tell. “I have none
        to tell.” “Yet.” Depictions of him: a painting, a photograph. “I’ve had
        my portrait made already.”
      </p>
      <p>
        So well cast. Ralph Ineson just sounds like that, huh. I wanted the
        lord and the knight to be played by the same person! Such a deep and
        patient film.
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, September 2022 to March 2025" />
    </BlogPage>
  );
}
