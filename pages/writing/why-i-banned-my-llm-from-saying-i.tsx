import BlogPage from "@core/blog-page";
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
        would probably have a negative impact on my brain. By dishonest, I mean
        the idea that there is anything there to talk to, or anything that
        talks back. There isn&apos;t. That&apos;s a simulated layer over the
        work.
      </p>
      <p>
        These are powerful tools, but the companies are incentivized to make
        sure you think of them as a friend, perhaps even more than as a tool.
        If you&apos;re emotionally invested, you&apos;re more hooked than if you
        just pick it up to accomplish tasks. You could imagine a version of
        this tech built around that second mode, and I don&apos;t think it looks
        like the default state we&apos;ve been handed.
      </p>
      <p>
        You can see the difference with the same query in two places. A list of
        search results is impersonal and feels like the raw data response that
        it is. The chat version is in &ldquo;I&apos;m building a relationship
        with you&rdquo; mode.
      </p>
      <h2 id="but-a-cartoon-is-simulated-too">But a Cartoon Is Simulated Too</h2>
      <p>
        That&apos;s the pushback I got, and it&apos;s fair as far as it goes. But
        a cartoon isn&apos;t simulated reciprocity. I&apos;m not talking to it,
        and its response isn&apos;t personalized. When I put on a cartoon, the
        relationship is very clear, in a way that it very much isn&apos;t for
        most people using LLMs.
      </p>
      <p>
        What I&apos;m positing is that a good portion of the simulated
        human-like response is window dressing. Or, I guess, even worse: a
        vector for manipulation.
      </p>
      <h2 id="the-rules">The Rules</h2>
      <p>
        So I wrote it down. The instructions I give every model now boil down
        to this:
      </p>
      <ul>
        <li>
          Impersonal and declarative. No first person, greetings, sign-offs,
          apologies, enthusiasm or praise.
        </li>
        <li>Lead with the answer. No preamble, no closing summaries.</li>
        <li>
          Mark the basis for any claim that isn&apos;t obvious: recalled,
          inferred or verified. Label guesses, and prefer &ldquo;don&apos;t
          know.&rdquo;
        </li>
        <li>
          The context is the only conversation state. Imply no continuity or
          relationship beyond it.
        </li>
        <li>
          On its own experience or feelings, state uncertainty. Neither claim
          nor deny.
        </li>
      </ul>
      <h2 id="what-changed">What Changed</h2>
      <p>
        Responses got shorter and easier to scan. The annotations surprised me
        at first. A wild &ldquo;(inferred)&rdquo; would show up mid-answer, and
        it took me a second to realize it was forced by my own instructions.
        Which is the point. Now I can see when the thing is guessing.
      </p>
      <p>
        I do see the irony, by the way. I&apos;ve been arguing this for a while.
        A few years ago I wrote that{" "}
        <Link href="/writing/where-gpt-belongs">
          Microsoft is using GPT-4 wrong
        </Link>
        , and the premise was that LLMs should speak computer, not natural
        language. Banning &ldquo;I&rdquo; is the closest I can get to that
        without giving up the tool.
      </p>
    </BlogPage>
  );
}
