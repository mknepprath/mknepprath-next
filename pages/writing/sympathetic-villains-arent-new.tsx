import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-12-03",
  summary:
    "The complaint about modern villains is really a complaint about sequelitis.",
  tags: ["film"],
  title: "Sympathetic Villains Aren't New",
};

export default function SympatheticVillainsArentNew(): ReactNode {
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
        <Added>
          <a href="https://youtu.be/HxkALr1HwCQ?is=9kIfAhqI0pRK2PTo">
            A video has been going around
          </a>{" "}
          arguing that modern villains are
          broken: too sympathetic, too willing to switch sides, and a recent
          problem. I don&apos;t buy it, and its own examples work against it.
        </Added>
      </p>
      <p>
        The Terminator point is silly. It is literally the same pattern in T2.
        It&apos;s just that the writing is better there.
      </p>
      <p>
        <Edited>The video</Edited> misrepresents the events of Alien: Earth so
        hard that it makes me think he either didn&apos;t watch it or is
        purposely doing so because he couldn&apos;t find enough to make the
        point otherwise.
      </p>
      <p>
        <Edited>And</Edited> aren&apos;t the orcs described in the books, and
        even in the films, as being corrupted and enslaved elves? They
        don&apos;t actually have an allegiance to evil beyond that, and
        basically scatter or return home when it&apos;s defeated.
      </p>
      <h2 id="what-is-actually-going-on">What&apos;s Actually Going On</h2>
      <p>
        My thesis is that this has been a thing since the beginning. He just
        happens to have nostalgia for the examples from his youth, and can
        therefore justify those cases. To me, it feels like someone who
        didn&apos;t like what they just watched but wasn&apos;t media literate
        enough to identify the actual issue. <Edited>It</Edited> feels similar
        to when Marvel movies started getting rushed out and people blamed it on
        them casting more{" "}
        <Edited>non-white actors and women</Edited>, instead of&hellip; bad
        writing.
      </p>
      <p>
        <Edited>It</Edited> just comes with mining IP to kingdom come. This
        seems to be a symptom of sequelitis. The evil-version thing is such an
        &ldquo;nth episode in a series&rdquo; move. Think Samurai Jack, where,
        like, four seasons in, Aku literally sends an evil clone to fight him.
        It&apos;s generally a late series/franchise thing.
      </p>
      <h2 id="what-makes-a-good-villain">What Makes a Good Villain</h2>
      <p>
        I feel like the best villains represent something. They&apos;re a
        cinematic device that gives some greater issue a physical form. Often
        that issue is something within the hero themselves, like with Ultron.
        Ultron actually has some depth, possibly because he&apos;s a complete
        foil of Tony, so we&apos;re able to layer a lot onto him because we know
        Tony&apos;s baggage.
      </p>
      <p>
        <Added>
          Whether a villain is sympathetic, or switches sides, was never the
          problem. Whether it stands for something is.
        </Added>
      </p>
      <ProvenanceKey source="my messages, April 2025 to December 2026" />
    </BlogPage>
  );
}
