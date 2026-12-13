import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import Link from "next/link";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-02-26",
  summary:
    "Guy Pearce plays Van Buren as the extraterrestrial that wealth inevitably turns all moneyed individuals into.",
  tags: ["film"],
  title: "The Brutalist Wants to Be Important",
};

export default function TheBrutalist(): ReactNode {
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
        Guy Pearce was by far the standout in The Brutalist, playing Van Buren
        as the extraterrestrial that wealth inevitably turns all moneyed
        individuals into. When we finally enter the community center, I
        couldn’t help but recall watching the crew enter the crashed ship in{" "}
        <Link href="/writing/alien-wages-of-fear">Alien</Link>.
      </p>
      <blockquote>
        <p>“Promise you won’t let it drive you mad.”</p>
      </blockquote>
      <p>
        It’s a film that so clearly wants to be important, and I tend to bounce
        off that vibe a bit, but I liked what I think it was going for and
        don’t understand the criticism of the second half at all. When{" "}
        <Edited>Adrien Brody</Edited> looked directly at the screen and said
        “Michael,” I felt that.
      </p>
      <p>
        I believe this one is going to sit well in my mind, given the full
        context I now have. Adored the opening and closing credits!
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, February 2025" />
    </BlogPage>
  );
}
