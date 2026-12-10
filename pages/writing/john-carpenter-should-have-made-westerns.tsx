import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-10-13",
  summary:
    "Almost all of Carpenter's films are westerns wearing different genre skins.",
  tags: ["film"],
  title: "John Carpenter Should Have Made Westerns",
};

export default function JohnCarpenterWesterns(): ReactNode {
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
        Weirdly, Vampires and Ghosts of Mars are the films that made something
        really click for me re: John Carpenter. <Edited>He</Edited>{" "}
        should&apos;ve been one of the great western directors, except that his
        career lined up with a time when everyone was sick of westerns. So
        almost all of his films are essentially <Edited>westerns</Edited>, but
        wearing different genre skins.
      </p>
      <p>
        We should&apos;ve gotten, like, four or five loosely connected
        Carpenter/Russell westerns, like Leone/Eastwood!
      </p>
      <h2 id="the-evidence">The Evidence</h2>
      <p>
        <Added>The Blank Check episode on The Ward</Added> is kind of
        incredible. <Edited>The</Edited> guest is a guy who personally knows
        him. The guest literally pitched a western to Carpenter, and later
        reveals that the star they were pitching was, of course, Kurt Russell.
      </p>
      <p>
        <Added>And Vampires almost had the cast for it.</Added> If the two
        leads had been Kurt Russell and Bruce Campbell, like they were
        originally planning&hellip; my god, masterpiece.
      </p>
      <p>
        Now I gotta watch Hateful Eight again, which is literally a western
        that has every single one of these elements, including a Carpenter plot
        and <Edited>a</Edited> Morricone score&hellip; everything except
        Carpenter.
      </p>
      <h2 id="the-sad-version">The Sad Version</h2>
      <p>
        <Added>Of the westerny projects he did take,</Added>{" "}
        <Edited>it</Edited> sounded like it was more that he was pitched them,
        and then he was like, &ldquo;this sounds kind of westerny, I&apos;ll do
        it.&rdquo;
      </p>
      <p>
        I really wonder if he kind of feels like a failure because of that.{" "}
        <Edited>He</Edited> never was able to circle back around to what he
        loved, and really tried to force it in his final couple films in a way
        that didn&apos;t work for people. It may be the reason he finally gave
        up to just play video games all the time.
      </p>
      <ProvenanceKey source="my messages, October 5–22, 2025" />
    </BlogPage>
  );
}
