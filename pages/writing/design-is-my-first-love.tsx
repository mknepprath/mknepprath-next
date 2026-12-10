import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2015-01-27",
  summary:
    "I owe any progress I've made career-wise to teaching myself to code, but design is my first love.",
  title: "Design Is My First Love",
};

export default function DesignIsMyFirstLove(): ReactNode {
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
        I owe any progress I&apos;ve made career-wise to teaching myself to
        code, but design is my first love.
      </p>
      <p>
        I do dev/design, but my position has been leaning more dev, so I&apos;ve
        been looking for design-related things to fill that void in my free
        time. Posting stuff on Dribbble and whatnot, too. I&apos;ve been
        planning an elaborate text adventure game that&apos;d be entirely on
        Twitter, played by tweeting back and forth with a bot.
      </p>
      <p>
        There&apos;s so much to learn in the web, I&apos;m not sure where I need
        to stop and focus on bringing it back to design.{" "}
        <Edited>I have a feeling in the back of my</Edited> head that I could be
        doing something bigger. I&apos;m confident I have what it takes, but
        <Edited> I</Edited> need an outlet.
      </p>
      <p>
        <Added>Someone told me</Added>{" "}
        <Edited>you get hired because of what you do outside of work.</Edited>{" "}
        Totally true.
      </p>
      <h2 id="since-then">Since Then</h2>
      <p>
        <Added>In 2018, I was applying for</Added>{" "}
        <Edited>
          a design systems role, which I&apos;d love to do, but since I&apos;d
          been a React dev for the past few years, my portfolio was pretty
          design-lite.
        </Edited>
      </p>
      <p>
        <Added>The next year I landed a job where</Added>{" "}
        I<Edited>&apos;m</Edited> the first developer they&apos;ve hired with a
        design background, so they&apos;re leaning on me for that expertise.{" "}
        <Added>By 2022,</Added> <Edited>I was</Edited> really zeroing in on
        places with design systems teams that are looking for engineers to work
        on them, building or maintaining.
      </p>
      <p>
        <Added>The need hasn&apos;t gone away.</Added> The interfaces I work on
        were previously built by engineers with no design background and no UI
        design principles. <Edited>I</Edited> kind of think the rise of JS
        frameworks like React caused this. <Edited>It</Edited> didn&apos;t need
        to, but it enabled a bunch of backend engineers to play front-end
        engineer without any of the knowledge of UI design, usability or
        accessibility.
      </p>
      <ProvenanceKey source="my messages, January 2015 to June 2024" />
    </BlogPage>
  );
}
