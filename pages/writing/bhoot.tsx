import BlogPage from "@core/blog-page";
import { ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-10-24",
  summary:
    "One of Bhoot's horror scenes takes place during an IMAX screening of Spider-Man, a film about possession.",
  tags: ["film"],
  title: "Bhoot Has Spider-Man in the Background",
};

export default function Bhoot(): ReactNode {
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
        One of the horror scenes in Bhoot takes place during an IMAX screening
        of Spider-Man (2002), a film in which Norman Osborn is possessed by the
        Green Goblin. Yes, this is significant to the plot of Bhoot (2003),
        possibly even underlining what is happening during that scene as you
        hear “Norman! Norman!!” being shouted in the background. I can’t
        believe there’s a whole horror scene playing out with Spider-Man
        playing behind it. How often do you see an IMAX theater in the movies?
      </p>
      <p>
        It’s The Exorcist, then. What if you shot The Exorcist like a soap
        opera? Hysterical, à la Häxan.
      </p>
      <p>
        It’s entirely sound. The bad scary stuff is insanely loud; the theater
        audience’s ears had to have been blown out. And the unfinished pillar
        was a Chekhov’s gun.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, October 2024" />
    </BlogPage>
  );
}
