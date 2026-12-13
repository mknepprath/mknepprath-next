import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2023-11-06",
  summary:
    "Whatever romanticization of fishermen still exists, Leviathan strips it away.",
  tags: ["film"],
  title: "Leviathan Is Shot Like a Serial Killer Is at the Reins",
};

export default function Leviathan(): ReactNode {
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
        Whatever romanticization of fishermen still exists,{" "}
        <Edited>Leviathan</Edited> strips it away. Fishing now is a cold,
        factory-efficient job of relentlessly repeating tasks involving sorting
        and chopping up live animals as quickly as possible. This thing is shot
        like a serial killer is at the reins. Surely there&apos;s a horror film
        shot like this. We be the serial killers of the natural world.
      </p>
      <p>
        No music, but it sorta pulls music out of the natural soundscape.
        Things scraping, humming, thumping. Man, it&apos;s basically all
        nightmare imagery.
      </p>
      <p>
        <Edited>My wife and I</Edited> had a long discussion after watching
        Tár about how there are so many worlds on this earth one rarely bears
        witness to unless one is a part of that world. Film <i>could</i> be a
        way to peer into these worlds, but most films are created by people who
        only know&hellip; film&hellip; and therefore can only offer a naive
        perspective of them. Tár felt like something different due to{" "}
        <Edited>Todd Field&apos;s</Edited> background in music and relentless
        attention to detail.
      </p>
      <p>
        And here, again, is something different. Leviathan offers a real
        anthropological glimpse into a mostly unknown world. Can&apos;t say
        that I necessarily enjoyed it, but it was undeniably enlightening. It
        would be a disservice to write a story about modern-day fishing without
        first watching Leviathan (or about medicine without experiencing De
        Humani Corporis Fabrica, for that matter).
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, November 2023" />
    </BlogPage>
  );
}
