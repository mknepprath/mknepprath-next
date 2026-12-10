import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-09-25",
  summary:
    "Most of this doesn't stick once customers are charged the actual cost for usage.",
  tags: ["ai"],
  title: "The Real Price of AI",
};

export default function TheRealPriceOfAi(): ReactNode {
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
        I don&apos;t think most of this sticks once customers are charged the
        actual cost for usage. <Edited>It&apos;s</Edited> just loss at this
        time, incredibly subsidized. Cost will be forced to go up.
      </p>
      <p>
        OpenAI is hoping that people get so reliant on it that they&apos;ll
        dish out whatever it costs when OpenAI decides to charge the price it
        actually costs to use it. (Also every other AI company.){" "}
        <Edited>Everyone&apos;s</Edited> offering it for free or cheap because
        they want market share. And then they&apos;ll price everyone out of it
        other than the big companies that can pay for large license packages.
      </p>
      <h2 id="hammer-and-nails">Hammer, Meet Nails</h2>
      <p>
        I think it&apos;s a powerful tool, with caveats, and the caveat is that
        we&apos;re in major &ldquo;I have a hammer, everything is a nail&rdquo;
        mode. It will eventually shake out to maybe N% of what it&apos;s used
        for right now actually making sense for the cost, and it will be the
        perfect tool for those things. <Edited>N</Edited> may be higher than I
        think, but it&apos;s being used for an insane amount of trivial things
        right now.
      </p>
      <p>
        <Added>
          A lot of it is the kind of task that shouldn&apos;t be done through
          ChatGPT at all,
        </Added>{" "}
        <Edited>because it&apos;s</Edited> probably 10,000x more expensive for
        no real gain.
      </p>
      <h2 id="the-bubble">The Bubble</h2>
      <p>
        Is it the dot-com bubble? Probably, right? 95% will collapse, and then
        it will continue to grow at a more reasonable rate.{" "}
        <Added>Underneath the pricing, there&apos;s a ceiling too:</Added> LLM
        tech has reached a local peak in the &ldquo;AI&rdquo; space. True
        artificial intelligence would require a different type of model
        entirely. There is no path to AGI on this road.
      </p>
      <ProvenanceKey source="my messages, May 2025 to November 2026" />
    </BlogPage>
  );
}
