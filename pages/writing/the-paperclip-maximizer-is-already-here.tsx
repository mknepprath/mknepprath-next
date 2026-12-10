import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-03-31",
  summary:
    "Past a certain size, a corporation is a machine turning all matter into money.",
  title: "The Paperclip Maximizer Is Already Here",
};

export default function PaperclipMaximizer(): ReactNode {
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
          People worry about an AI that turns all matter into paperclips.
        </Added>{" "}
        The paperclip problem is already here, <Edited>in my opinion</Edited>!
        Once a corporation reaches a certain size, there&apos;s no longer a
        human at the wheel. It&apos;s a giant machine with a singular primary
        goal of delivering value to shareholders. They&apos;re turning all
        matter into money.
      </p>
      <p>
        I have a longstanding belief that at some threshold of scale, these
        companies take on a mind of their own, and it&apos;s no longer about the
        execs at all. So the real question is: what would a short-term
        profit-motivated zombie do? Pretty much everything makes sense in this
        context.
      </p>
      <h2 id="creative-work">What It Does to Creative Work</h2>
      <p>
        In order to get a budget for something, you need to be able to say
        &ldquo;this change will yield this % improvement <Edited>in</Edited>{" "}
        revenue,&rdquo; and creative work is just totally at odds with that
        mentality. I can say &ldquo;let&apos;s replace our nasty old logo
        because people will view us as more competent and friendly,&rdquo; but
        if I can&apos;t say &ldquo;people will like us 20% more and that will
        yield a 15% increase in revenue&rdquo; with evidence, then it&apos;s not
        going anywhere. And that&apos;s just capitalism at its core. It&apos;s a
        system that can&apos;t handle something that doesn&apos;t math out.
      </p>
      <p>
        It&apos;s capitalist logic: cut until you can&apos;t anymore, until it
        impacts the bottom line. Spending any more than that is waste, a drag on
        the shareholders. Mediocrity is a side effect of that.
      </p>
      <p>
        I see it in the fight over public land, as well. Destroy beauty so we
        can convert it into capital.{" "}
        <Added>Imagine commissioning St. Peter&apos;s Basilica today.</Added>{" "}
        We&apos;d just be like, so we need a big box to put a lot of people in.
        Great, easy.
      </p>
      <h2 id="pockets-of-culture">Pockets of Culture</h2>
      <p>
        I&apos;m convinced that for creativity to survive, it&apos;s all about
        pockets of culture protecting it, because the overarching system will
        crush it. <Edited>That explains Apple.</Edited>
      </p>
      <p>
        <Added>If you&apos;re starting out in creative work,</Added>{" "}
        <Edited>do good work, and know that</Edited> it&apos;ll be a lot easier
        if you are somewhere that values that kind of work more.
      </p>
      <ProvenanceKey source="my messages, March 31 to September 22, 2025" />
    </BlogPage>
  );
}
