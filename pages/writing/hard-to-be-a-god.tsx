import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-09-27",
  summary:
    "A sci-fi film that never looks like one: equal parts beautiful and repulsive, sometimes hard to look at, but more often, hard to look away.",
  tags: ["film"],
  title: "Hard to Be a God Puts You Too Close",
};

export default function HardToBeAGod(): ReactNode {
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
          Hard to Be a God is about scientists from Earth observing a planet
          stuck in its Middle Ages.
        </Added>{" "}
        Absolutely adore this premise and how it turns this into a sci-fi film
        without ever looking like one. What it looks like is equal parts
        beautiful and repulsive: sometimes hard to look at, but more often, hard
        to look away.
      </p>
      <p>
        Probably the most a film has captured how nasty the medieval times must
        have been. And yet, sci-fi? It&apos;s about scientists observing, but
        you&apos;re not viewing things from that perspective. You&apos;re IN it.{" "}
        <Edited>Too close to it, like the scientists have gotten.</Edited>
      </p>
      <p>
        Could not imagine experiencing this on the big screen with the way the
        camera <Edited>moves</Edited>: following people around, hyper close-up
        at all times, objects and people constantly moving in and around the
        camera, Cool World-style. Fifty things happening in frame at all times.
        People getting smacked by things all the time, but they&apos;re used to
        it. People spitting all the time, smelling things all the time. No
        music at all.
      </p>
      <p>
        So a lot of what I thought was interesting and unique about Russian Ark
        is really just... Russian cinema? Russians love their camera to be
        present, following people around, with everyone muttering different
        things around it.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, September 2024" />
    </BlogPage>
  );
}
