import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2022-08-21",
  summary:
    "Prey's bison scene calls back to the first Predator, and then reveals a different monster.",
  tags: ["film"],
  title: "The Bison Scene in Prey",
};

export default function TheBisonSceneInPrey(): ReactNode {
  return (
    <BlogPage
      dateTime={meta.publishedAt}
      description={meta.summary}
      title={meta.title}
    >
      <header>
        <h1>{meta.title}</h1>
      </header>
      <blockquote>
        <p>
          ⚠︎ This post contains spoilers for Prey (2022).
        </p>
      </blockquote>
      <p>
        I feel like I could write a diatribe on the bison scene.
      </p>
      <p>
        The first Predator has the scene of them finding the skinned bodies,
        and it&apos;s terrifying and grotesque. And this is totally meant to
        call back to that, of course. I even remember thinking: this looks like
        the work of the Predator, but this doesn&apos;t follow the pattern of
        how it does things. So there&apos;s this cognitive dissonance created
        there.
      </p>
      <p>
        <Edited>You&apos;re</Edited> tuned to think only a monster could do
        this. And then it turns out the monster is conquest. French
        colonialism.
      </p>
      <ProvenanceKey source="my messages, August 21, 2022" />
    </BlogPage>
  );
}
