import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-12-02",
  summary:
    "Hitchcock really built a career on the irony of discussing murder with casual indifference.",
  tags: ["film"],
  title: "Strangers on a Train, Book and Film",
};

export default function StrangersOnATrain(): ReactNode {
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
        Hitchcock built an entire career on the irony of discussing murder with
        casual indifference. His favorite thing is people talking
        matter-of-factly about murder. The dinner party scene, discussing murder
        with Cunningham (gun) and Anderson (poison), is very much in
        conversation with Shadow of a Doubt.
      </p>
      <blockquote>
        <p>
          &ldquo;I don&apos;t think that&apos;s a nice way to make money.&rdquo;
        </p>
      </blockquote>
      <p>
        <Edited>
          That&apos;s about people going to see the scene of the crime on the
          island at the fair.
        </Edited>{" "}
        It&apos;s kind of about how the practical steps of committing a murder
        are maybe 5% of it.
      </p>
      <h2 id="doubles">Doubles</h2>
      <ul>
        <li>
          It&apos;s just the two main dudes, Guy Haines and Bruno Anthony. We
          follow their shoes until they accidentally touch.
        </li>
        <li>
          (In the book, Bruno is described as having an &ldquo;old fashioned
          foot,&rdquo; which might be why that style of shoe was chosen.)
        </li>
        <li>
          (In the book, Guy feels safe confiding in Bruno as a fellow
          &ldquo;degenerate&rdquo; in a way, which then is what curdles back on
          him.)
        </li>
        <li>
          Guy is basically Bruno&apos;s father in this. Kind of. Bruno asks for
          money from his father like Miriam asks Guy. Carlotta was Bruno&apos;s
          father&apos;s redhead like Miriam is to Guy.
        </li>
        <li>
          <Edited>
            (In the book, Guy is an architect, and Bruno&apos;s father is
            murdered.)
          </Edited>
        </li>
        <li>
          Bruno sees Miriam every time he sees Babs, and the music plays. Her
          similar appearance becomes a part of it: the lighter, the reflection
          in her glasses.
        </li>
        <li>
          (In the book, it would certainly be doing more than the Tunnel of Love
          if not for the Hays Code.)
        </li>
        <li>
          &ldquo;I&apos;ve just been talking to your shadow,&rdquo; Babs says,
          while Anne talks to his shadow self. They&apos;re his shoulder angels.
        </li>
        <li>
          Bruno draws up murder plans like Guy&apos;s architecture drawings.
        </li>
        <li>
          When Bruno calls Guy over and they&apos;re chatting, Bruno is behind
          bars. Then the police show up and Guy moves behind bars. &ldquo;You
          got me acting like a criminal.&rdquo;
        </li>
        <li>
          Guy catches his reflection a number of times and looks frightened,
          grim.
        </li>
      </ul>
      <h2 id="other-notes">Other Notes</h2>
      <ul>
        <li>
          When the bus pulls away and it&apos;s the fair entrance with the
          Ferris wheel in the background. How??
        </li>
        <li>The strangulation reflected in her glasses. Brilliant shot.</li>
        <li>Babs serves as the audience&apos;s stand-in.</li>
        <li>
          The Challengers shot: heads going back and forth during tennis while
          Bruno stares directly at him.
        </li>
        <li>
          The carousel somehow feels a little bit less silly this time.
          &ldquo;My little boy!&rdquo; Cut to the kid having a blast.
        </li>
        <li>
          Just sitting here jealously watching people efficiently travel by
          train in America.
        </li>
      </ul>
      <ProvenanceKey source="my notes and Letterboxd reviews, January 2025 to December 2026" />
    </BlogPage>
  );
}
