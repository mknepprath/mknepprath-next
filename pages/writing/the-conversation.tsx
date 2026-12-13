import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-03-08",
  summary:
    "Harry Caul is an agent of paranoia who can't keep up with how paranoid he should be.",
  tags: ["film"],
  title: "Harry Caul Is a Frog Boiling in Its Own Water",
};

export default function TheConversation(): ReactNode {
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
        <Edited>Harry Caul, in Coppola&apos;s The Conversation,</Edited> is a
        frog boiling in its own water. Rightfully paranoid as an agent of
        paranoia himself, he&apos;s still unable to grasp how quickly the
        ground has shifted beneath him as the film escalates from routine
        observation to full-blown corporate espionage and the surveillance
        state. He&apos;s unnerved by a neighbor knowing his birthday and his
        girl asking too many questions, yet never gives the pen or the eager
        visitor a second thought after the convention.
      </p>
      <p>
        He&apos;s an observer, but not invisible. In fact, he&apos;s constantly
        being observed himself: his neighbor, his mistress, the mime. Despite
        all his locks and lack of phone. He&apos;s the type of character
        you&apos;d expect to be a recluse, but he&apos;s not.
      </p>
      <blockquote>
        <p>&ldquo;I&apos;m not afraid of death. I am afraid of murder.&rdquo;</p>
      </blockquote>
      <p>
        As a source of paranoia, he&apos;s feeling the paranoia he&apos;s
        adding to the world. Even he can&apos;t keep up with how paranoid he
        should be. Caul created a world he no longer fits into.
      </p>
      <p>
        <Edited>The Nixon tapes came out in &apos;73, and Nixon is on the TV.</Edited>{" "}
        A poetic film that feels like a perfect snapshot of its time; it
        captured the mood of the time without being obnoxious about it. The
        mime was an incredible opening statement: a silent observer, spreading
        discomfort to everyone he followed.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, March 2025" />
    </BlogPage>
  );
}
