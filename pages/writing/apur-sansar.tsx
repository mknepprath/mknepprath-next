import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-12-18",
  summary:
    "The last film of the Apu trilogy, and the story Apu throws to the wind.",
  tags: ["film"],
  title: "Apur Sansar and the Women in Apu's Life",
};

export default function ApurSansar(): ReactNode {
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
        I&apos;m still grappling with the scene in Apur Sansar, arguably one of
        the most beautifully shot and scored in{" "}
        <Edited>Satyajit Ray&apos;s Apu trilogy</Edited>, when Apu throws his
        story to the wind. There&apos;s a metatextual irony at play here, as it
        is <i>his</i> story, the one we&apos;ve been watching, committed to film
        forever.
      </p>
      <p>
        Perhaps more accurately, it&apos;s a story about the women in Apu&apos;s
        life. <Added>The whole trilogy is.</Added> Based
        on what happened to his sister, then his mother, I predicted his wife
        would die. But I sure was expecting to see more of her first.
      </p>
      <p>
        Dude never catches a break. Never, except that he&apos;s still alive.
        Honestly, he should break down like this, given all he&apos;s been
        through. He probably thinks he&apos;s cursed, which would be so real.
        Given the clear echo of his son&apos;s introduction mirroring his own in
        Pather Panchali, Apu&apos;s flight feels almost like an attempt to
        escape a cursed death loop. <Edited>Then his son has</Edited> a
        fever&hellip; great. That&apos;s only ever meant one thing.
      </p>
      <blockquote>
        <p>&ldquo;I&apos;m well, but my heart is sick.&rdquo;</p>
      </blockquote>
      <ProvenanceKey source="my notes and Letterboxd review, December 2024" />
    </BlogPage>
  );
}
