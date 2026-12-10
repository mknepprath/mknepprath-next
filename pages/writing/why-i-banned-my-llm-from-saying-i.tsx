import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import Link from "next/link";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-09-25",
  summary:
    "I've banned LLMs from speaking in the first person. The simulated person on the other end is window dressing, or worse.",
  tags: ["ai"],
  title: "Why I Banned My LLM from Saying “I”",
};

export default function WhyIBannedMyLlmFromSayingI(): ReactNode {
  return (
    <BlogPage
      dateTime={meta.publishedAt}
      description={meta.summary}
      title={meta.title}
    >
      <header>
        <h1>{meta.title}</h1>
      </header>
      <p>I&apos;ve banned LLMs from speaking in the first person.</p>
      <p>
        I realized that working with a tool in a dishonest mode for years
        probably would negatively impact the brain.{" "}
        <Added>By dishonest, I mean</Added> the idea that there is anything
        there to talk to, or <Edited>anything that</Edited> talks back. There
        isn&apos;t. That&apos;s a simulated layer over the work.
      </p>
      <p>
        These are powerful tools, but the companies are incentivized to make
        sure you think of <Edited>them</Edited> as a friend, perhaps even more
        than <Edited>as</Edited> a tool. If you&apos;re emotionally invested,
        you&apos;re more hooked than if you just pick it up to accomplish
        tasks. You could imagine that version of this tech, and I don&apos;t
        think it looks like this default state.
      </p>
      <p>
        <Edited>
          Search the same query in Google and in ChatGPT. A list of search results is impersonal and
          feels like the raw data response that it is. The chat version is in
        </Edited>{" "}
        &ldquo;I&apos;m building a relationship with you&rdquo; mode.
      </p>
      <h2 id="but-a-cartoon-is-simulated-too">But a Cartoon Is Simulated Too</h2>
      <p>
        <Added>That&apos;s the pushback I got.</Added> It&apos;s not simulated
        reciprocity. I&apos;m not talking to it, and the response isn&apos;t
        personalized. When I play a cartoon, I think the relationship is very
        clear, in a way that it very much isn&apos;t for{" "}
        <Edited>most</Edited> people using LLMs.
      </p>
      <p>
        What I&apos;m positing is that a good portion of the simulated
        human-like response is window dressing. Or, I guess, even worse: a
        vector for manipulation.
      </p>
      <h2 id="the-rules">The Rules</h2>
      <p>
        <Added>
          So I wrote it down. The instructions I give every model boil down to
          this:
        </Added>
      </p>
      <ul>
        <li>
          <Edited>
            Impersonal and declarative. No first person, greetings, sign-offs,
            apologies, enthusiasm or praise.
          </Edited>
        </li>
        <li>
          <Edited>Lead with the answer. No preamble, no closing summaries.</Edited>
        </li>
        <li>
          <Edited>
            Mark the basis for any claim that isn&apos;t obvious: recalled,
            inferred or verified. Label guesses, and prefer &ldquo;don&apos;t
            know.&rdquo;
          </Edited>
        </li>
        <li>
          <Edited>
            The context is the only conversation state. Imply no continuity or
            relationship beyond it.
          </Edited>
        </li>
        <li>
          <Edited>
            On its own experience or feelings, state uncertainty. Neither claim
            nor deny.
          </Edited>
        </li>
      </ul>
      <h2 id="what-changed">What Changed</h2>
      <p>
        <Added>
          The answers got shorter and easier to scan, and a wild
          &ldquo;(inferred)&rdquo; started showing up mid-answer. It took me a
          second:
        </Added>{" "}
        I realized the &ldquo;(inferred)&rdquo; was an annotation forced by my
        instructions. <Added>
          Which is the point. Now the output marks which claims are inferences.
        </Added>
      </p>
      <p>
        <Added>I&apos;ve been arguing some version of this for a while. In</Added>{" "}
        <Link href="/writing/where-gpt-belongs">
          <Added>Microsoft Is Using GPT-4 Wrong</Added>
        </Link>
        <Added>, three years ago,</Added> the premise was: LLMs should speak
        computer, not natural language.{" "}
        <Added>
          Banning &ldquo;I&rdquo; is the closest I can get to that without
          giving up the tool.
        </Added>
      </p>
      <ProvenanceKey source="my messages, September 22–26, 2026" />
    </BlogPage>
  );
}
