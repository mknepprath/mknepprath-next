import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-06-13",
  summary:
    "Why focus on the heroics of the rescue rather than the forces that led a group of grown men to court disaster to begin with?",
  tags: ["film"],
  title: "Manjummel Boys Thinks It's About a Rescue",
};

export default function ManjummelBoys(): ReactNode {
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
        Malayalam cinematographers went crazy last year. Manjummel Boys looks
        incredible. I increasingly think the photography in this industry has
        rapidly outpaced the other elements.
      </p>
      <p>
        <Edited>It’s a film</Edited> that thinks it’s about a rescue, not the
        social and economic forces behind a group of grown adult men needing to
        act out like rambunctious teens, leading to a near disaster. I
        couldn’t help but wonder why it focused on the heroics of the rescue
        rather than <Edited>what led them to court</Edited> disaster to begin
        with. It almost gets there in the end.
      </p>
      <p>
        I mean, the vibe is a bunch of dudes acting childish, but I guess
        it’s unusual and nice to see a large group of men just being friends
        and hanging out. So many group photos. Sweet that they’ve been friends
        since childhood.
      </p>
      <p>
        I have since discovered that they all basically were teens and young
        adults. I think I would have liked it a lot more if they’d cast men
        closer in age to those involved in the real event. Makes a bit more
        sense now!
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, June 2025" />
    </BlogPage>
  );
}
