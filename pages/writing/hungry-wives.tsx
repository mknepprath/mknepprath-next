import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2023-10-08",
  summary:
    "George A. Romero's witch movie is closer to A Serious Man than to a horror film.",
  tags: ["film"],
  title: "Hungry Wives Isn't Horror",
};

export default function HungryWives(): ReactNode {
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
        George A. Romero&apos;s Hungry Wives feels mis-genred as horror, unless
        the presence of witches automatically makes something horror. It&apos;s
        much more similar to the Coens&apos; <i>A Serious Man</i> than anything.
      </p>
      <p>
        Speaking of witches, I&apos;ve been seeing a lot of them during this
        October project, and the progression has been interesting. In
        H&auml;xan, witchcraft is compared to hysteria, both being labels used
        as weapons by those in power to disenfranchise women. In Rosemary&apos;s
        Baby, the witches have appropriated the term to gaslight the one normal
        person in the film.
      </p>
      <p>
        This one is the most empathetic of the bunch, while still, I think, a
        tragedy. There are a couple of mirroring shots at the beginning and end
        that are very telling.{" "}
        <Edited>And it has the best line of advice</Edited> post-Rosemary&apos;s
        Baby:
      </p>
      <blockquote>
        <p>&ldquo;If the mousse tastes chalky don&apos;t eat it.&rdquo;</p>
      </blockquote>
      <ProvenanceKey source="my notes and Letterboxd review, October 2023" />
    </BlogPage>
  );
}
