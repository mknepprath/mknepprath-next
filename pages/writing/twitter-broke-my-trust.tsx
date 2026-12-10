import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2023-11-21",
  summary:
    "Twitter broke my trust in centralized platforms when it killed all my apps and bots.",
  title: "Twitter Broke My Trust",
};

export default function TwitterBrokeMyTrust(): ReactNode {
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
        Twitter broke my trust in these centralized platforms when they killed
        all my apps and bots&hellip; I should write about this, actually.
      </p>
      <h2 id="before">Before</h2>
      <p>
        I love Twitter. I think it&apos;s pretty powerful. <Edited>I</Edited>{" "}
        discovered/met more interesting people through it than any other
        platform. <Added>That was 2015, when</Added> I&apos;d been planning an
        elaborate text adventure game that&apos;d be entirely on Twitter,
        played by tweeting back and forth with a bot.
      </p>
      <p>
        <Added>
          That became @familiarlilt. Then came @robot_mk, which
        </Added>{" "}
        behind the scenes actually predicts more of the conversation, not just
        the response it tweets. <Added>Then @EveryPkmnCard, and</Added>{" "}
        <Edited>@TheZoneOfTruth, using</Edited> machine learning to generate new
        TAZ Balance episode intros.
      </p>
      <h2 id="i-defeated-twitter">I Defeated Twitter</h2>
      <p>
        <Added>In 2020,</Added> I was drafting a blog post called &ldquo;I
        defeated Twitter,&rdquo; but it ain&apos;t called that anymore.{" "}
        <Edited>I</Edited> discovered that Twitter makes it basically impossible
        to delete old likes, so I was like, oh, a challenge, here we go.
      </p>
      <p>
        The weird thing to me is not even Twitter has access to those old likes,
        as far as I can tell. Their JavaScript-less site doesn&apos;t show old
        likes at all, and their API can&apos;t find them. I&apos;d only gone
        from, like, 66k likes to 62k.
      </p>
      <h2 id="after">After</h2>
      <p>
        <Added>
          Then the API went away, and the bots went with it. The lesson
          wasn&apos;t about Twitter specifically.
        </Added>{" "}
        <Edited>I don&apos;t</Edited> think any platforms have good policies
        around it. Gotta self-host.
      </p>
      <ProvenanceKey source="my messages, January 2015 to November 2023" />
    </BlogPage>
  );
}
