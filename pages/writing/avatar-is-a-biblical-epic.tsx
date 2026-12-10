import BlogPage from "@core/blog-page";
import { ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-12-26",
  summary:
    "The storytelling style of the Avatar movies is literally biblical epic.",
  tags: ["film"],
  title: "Avatar Is a Biblical Epic",
};

export default function AvatarIsABiblicalEpic(): ReactNode {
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
        Avatar isn&apos;t just a big movie. It&apos;s structured like a biblical
        epic—and once you see it, you can&apos;t unsee it.
      </p>
      <p>
        The parallels are everywhere. You&apos;ve got the exodus narrative: a
        people displaced from their homeland, struggling to survive in a hostile
        land that&apos;s promised to them. The chosen one who emerges to lead
        them. Generational warfare that spans films. And Pandora itself
        functions like a covenant—not just a setting, but a living agreement
        between the Na&apos;vi and their world. It&apos;s the same DNA as The
        Ten Commandments or Ben-Hur: grand, mythic, and built on the idea that
        history is cyclical and spiritual.
      </p>
      <p>
        But here&apos;s where it gets interesting. The sequels completely
        subvert the white savior arc from the first film. Jake Sully
        doesn&apos;t save the Na&apos;vi—his presence is a curse. His being
        there is what keeps drawing destruction down on them. Humanity
        isn&apos;t redeemed or reformed. We&apos;re just irredeemably evil, and
        the Na&apos;vi have to defend themselves against us again and again,
        across generations. It&apos;s less inspirational and more tragic. The
        messiah figure becomes the problem.
      </p>
      <p>
        A friend pointed this out to me and I haven&apos;t been able to unsee
        it. It reframes the entire series as something stranger and more
        ambitious than it initially appears.
      </p>
      <p>
        Also, Avatar&apos;s probably going to be the first $3 billion movie.
        It&apos;ll get there on inflation alone, honestly. Which just proves the
        point—we&apos;re watching a modern epic, whatever you think of its
        politics.
      </p>
      <ProvenanceKey source="my messages, December 25, 2025 to January 21, 2026, and a conversation with Devin Rubink" />
    </BlogPage>
  );
}
