import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-11-09",
  summary:
    "The Great Dictator was made and released at the beginning of the war, before anyone knew the horrors that were yet to come.",
  tags: ["film"],
  title: "Chaplin Imagined an End That Hadn't Happened",
};

export default function GreatDictator(): ReactNode {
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
        Considering the subject matter of The Great Dictator, I was shocked to
        see the year this movie was released in. This was made and released at
        the beginning of the war. No one knew the horrors that were yet to come.
        Chaplin was imagining an end that had not yet occurred!
      </p>
      <p>
        <Edited>
          Chaplin&apos;s Jewish barber shows the rapidity and shock of the
          change
        </Edited>{" "}
        by constantly going for the cops when they&apos;re now a round-up gang.
        The humor is dark. &ldquo;I&apos;ve got a bright idea&rdquo; hangs him
        from the light. &ldquo;Oh, no harm,&rdquo; with a noose around his
        neck.
      </p>
      <p>
        <Added>And it&apos;s still a comedy.</Added> The paint on the face is
        blatant B&amp;W silent comedy hijinks. The coins may be as funny as the
        lunch machine <Added>in Modern Times</Added>, and this did the
        barbershop chair gag before Bugs Bunny!
      </p>
      <blockquote>
        <p>
          &ldquo;Your cause is doomed to failure because it&apos;s built on the
          stupid, ruthless persecution of innocent people.&rdquo;
        </p>
      </blockquote>
      <p>
        <Added>Then the final speech.</Added>
      </p>
      <blockquote>
        <p>
          &ldquo;Let us fight for a new world, a decent world that will give men
          a chance to work, that will give youth a future, and old age security.
        </p>
        <p>By the promise of these things, brutes have risen to power.</p>
        <p>But they lie.</p>
        <p>They do not fulfill that promise.</p>
        <p>They never will!&rdquo;</p>
      </blockquote>
      <ProvenanceKey source="my notes and Letterboxd reviews, September 2022 and November 2024" />
    </BlogPage>
  );
}
