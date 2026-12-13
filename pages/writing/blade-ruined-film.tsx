import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2023-10-24",
  summary:
    "Blade feels like it defined, and possibly ruined, cinema for at least a decade to come.",
  tags: ["film"],
  title: "Blade Ruined Film for a Decade",
};

export default function BladeRuinedFilm(): ReactNode {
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
        <Edited>My horror survey</Edited> started in the 1920s, and now
        I’m watching Blade. What a journey. Kind of feels like this film
        defined (and possibly ruined) cinema for at least a decade to come.
        Cold, corporate, lots of blue, sterile, glass, interior office
        waterfalls. Is this where it started? The cold sterile blue corporate
        setting feels extremely 2000s to me.
      </p>
      <p>
        “You’re the chosen one,” and I was already in disbelief that this came
        out before The Matrix.
      </p>
      <p>
        <Edited>In 2002, Blade II</Edited> plays exactly like a Phase 4 MCU
        film, including the impressive special effects… for 2002. Why make a
        new Blade?
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, October 2023" />
    </BlogPage>
  );
}
