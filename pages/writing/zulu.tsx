import BlogPage from "@core/blog-page";
import { ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-05-03",
  summary:
    "There is a story in Zulu, but it does not belong to the British.",
  tags: ["film"],
  title: "Zulu Isn't the British Story",
};

export default function Zulu(): ReactNode {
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
        Zulu is famous for being nice to look at and defended by many as an
        unbiased rendition of an important historical event, but… come on.
        It’s an understatement to say I had a hard time empathizing with these
        protagonists: colonizers mowing down hundreds of men fighting to defend
        their native land. It’s like Seven Samurai, except it’s impossible to
        have sympathy for the protagonists.
      </p>
      <p>
        I know care was taken to consult and cast actual Zulu people in this
        film, but this didn’t stop them from being depicted as anything but
        rampaging monsters. In fact, they’re treated exactly like the
        velociraptors in Jurassic Park; there’s even a Muldoon-like character
        laying out how the Zulu are testing their walls for weak points.
        “Noble creatures.” Cunning.
      </p>
      <p>
        The music is amazing, kind of surreal. There was care taken with the
        Zulu representation; they just needed to be the main focus. There is a
        story here, but it does not belong to the British.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, May 2024" />
    </BlogPage>
  );
}
