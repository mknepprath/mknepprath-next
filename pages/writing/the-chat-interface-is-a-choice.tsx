import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-11-06",
  summary:
    "The conversational wrapper around LLMs is a product decision, not a property of the technology.",
  tags: ["ai"],
  title: "The Chat Interface Is a Choice",
};

export default function TheChatInterfaceIsAChoice(): ReactNode {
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
        The difference between <Edited>an LLM</Edited> and other complex
        functions I&apos;ve worked with is primarily that the other complex
        functions don&apos;t speak to me like a human. And so much of this
        discussion comes down to this fact.
      </p>
      <p>
        The fact that it can simulate conversation intentionally obfuscates the
        fact that it is an algorithm you&apos;re sending input to in exchange
        for an output. These companies choose to have it respond in a way that
        looks authored, implying some spark of life or inspiration that is
        difficult for our minds to reject.
      </p>
      <p>
        But this is a choice by the companies. They could more honestly and
        simply output a code block or paragraph or whatever.{" "}
        <Edited>It would</Edited> even save a significant number of tokens,
        I&apos;m sure.
      </p>
      <p>
        <Added>The Turing test should have tipped us off.</Added> Little-known
        fact about the Turing test: it was passed by programming people, rather
        than <Edited>by</Edited> reaching a certain level of true intelligence.
      </p>
      <p>
        <Added>
          None of this makes it useless. It makes it a tool, and a tool still
          takes skill.
        </Added>{" "}
        You personally have the ability to query it correctly and discern if
        the results are good, or if you need to query differently.
      </p>
      <ProvenanceKey source="my messages, November 6, 2026" />
    </BlogPage>
  );
}
