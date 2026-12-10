import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-12-10",
  summary:
    "“Skill” is another word co-opted by LLM companies to anthropomorphize their software.",
  tags: ["ai"],
  title: "What Skill Means",
};

export default function WhatSkillMeans(): ReactNode {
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
        I think &ldquo;skill&rdquo; is another word co-opted by LLM companies
        to anthropomorphize their software. The definition gets flattened to
        &ldquo;ability to do something&rdquo; when it actually means something
        closer to &ldquo;ability to be good at something.&rdquo;
      </p>
      <p>
        <Added>
          A friend put it in terms of addition. Anyone with a calculator has the
          ability to add numbers they couldn&apos;t add on their own, but that
          doesn&apos;t make them skilled at it. Someone who adds numbers in
          their head without thinking about it, that&apos;s a skill.
        </Added>
      </p>
      <p>
        And much of being, or getting, good at something is still
        indiscernible.{" "}
        <Added>
          Experts often can&apos;t explain what makes them good, so a skill
          can&apos;t be written down in full. Yet a written-down set of
          instructions that a model reads when it needs them is exactly what
          the LLM companies are calling a skill.
        </Added>
      </p>
      <h2 id="the-knowledge-calculator">The Knowledge Calculator</h2>
      <p>
        <Added>
          The same friend has started calling AI a &ldquo;knowledge
          calculator,&rdquo; and asked whether it matters how much skill a human
          has once we have one.
        </Added>
      </p>
      <p>
        <Edited>My</Edited> optimistic take on this is that the ceiling of the
        knowledge calculator is set by the human output that has been generated
        up to the current point in time. So <Edited>the</Edited> new human role
        may be to continue to push that ceiling higher through increased human
        expertise and intuition.
      </p>
      <p>
        I&apos;m not sure I am this optimistic, to be fair. I think it&apos;s
        just as silly to consider how intelligent an LLM is as it is to ask how
        smart a calculator is.
      </p>
      <ProvenanceKey source="a group chat and a conversation with Claude, December 10, 2026" />
    </BlogPage>
  );
}
