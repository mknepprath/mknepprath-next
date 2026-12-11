import BlogPage from "@core/blog-page";
import { ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-10-18",
  summary:
    "A flawed adaptation that doesn't hold back, and a lot of The Lord of the Rings.",
  tags: ["film"],
  title: "Bram Stoker's Dracula, From a Reader of the Book",
};

export default function BramStokersDracula(): ReactNode {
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
        Seriously, how much is The Lord of the Rings trilogy indebted to this
        one film? Think of that beautiful opening battle scene, Dracula&apos;s
        ever-watching eyes, and, yes, Renfield as a proto-Gollum, all the way
        down to his voice.
      </p>
      <p>
        The sheer audacity of this whole thing will probably grow on me, but I
        do have some mixed feelings about how this was adapted. I know
        that&apos;s annoying! I loved seeing scenes from the book I&apos;d never
        seen on film before, but I thought the book handled many of them so
        much better (and creepier??).
      </p>
      <p>
        For instance, the line, &ldquo;We&apos;ve all become God&apos;s mad
        men,&rdquo; hits so hard in the book because it&apos;s said when the
        characters are coming to terms with the reality of vampirism and
        realize how isolated they are from civilization due to their shared
        &ldquo;delusion&rdquo; that is Dracula. In the film, it&apos;s a
        post-battle quip.
      </p>
      <h2 id="book-vs-film">Book vs. Film</h2>
      <p>
        I had just read the book, and I honestly couldn&apos;t imagine watching
        this without having read it. As a reader of the book, I appreciate how
        loyal this is to the letters and diaries, but it&apos;s not that
        cinematic.
      </p>
      <ul>
        <li>
          Dracula walking on the wall was a lot creepier in the book than here.
        </li>
        <li>I don&apos;t recall Mina and Dracula hanging out so much.</li>
        <li>
          I don&apos;t recall Dracula being a dog monster. Doesn&apos;t he
          actually control a zoo wolf to attack them? The movie confuses it all.
        </li>
        <li>
          Mina has a lot more agency here, which is good, but it also
          compromises her. Mina gets the final moment.
        </li>
      </ul>
      <h2 id="other-notes">Other Notes</h2>
      <ul>
        <li>
          The mismatched shadows are supposed to be a trick, but they&apos;re
          kinda annoying.
        </li>
        <li>The castle looks like a giant man on a throne, no?</li>
        <li>The movie is way more horny than I&apos;d anticipated.</li>
        <li>Absinthe, zoomed in to SIN.</li>
        <li>
          The old Oldman makeup is actually pretty accurate to how he&apos;s
          aged in real life. Sorry, Gary.
        </li>
        <li>What is this American accent?? What?? Keanu kinda disappears for too long.</li>
      </ul>
      <p>
        I think it&apos;s a flawed adaptation that doesn&apos;t hold back and
        allowed me to see scenes I&apos;d never seen depicted on film.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, October 2024" />
    </BlogPage>
  );
}
