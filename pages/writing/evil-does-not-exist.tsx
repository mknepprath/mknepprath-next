import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-03-27",
  summary:
    "Hamaguchi dares to ask what if Takumi, and everyone else, is complicated, with completely unique, deep inner lives.",
  tags: ["film"],
  title: "Evil Does Not Exist Puts the Lie to Film",
};

export default function EvilDoesNotExist(): ReactNode {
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
        A more conventional film would juxtapose the highfalutin city
        folk&apos;s view of Takumi with a more earthly, calm, cherubic Takumi.
        Hamaguchi dares to ask, what if Takumi is also a complicated character?
        In fact, what if everyone is complicated with completely unique, deep
        inner lives?
      </p>
      <p>
        <Edited>
          The city folk come to build a glamping site upstream of Takumi&apos;s
          village.
        </Edited>{" "}
        The pollution upstream is capital. I knew <Edited>one of them</Edited>{" "}
        was going to try chopping wood; I could feel his yearning to escape was
        real. &ldquo;That felt great.&rdquo; The allure of not just
        nature, but manual labor as well.
      </p>
      <p>
        <Edited>Then the ending.</Edited> Why does he commit murder? Does he?
        Was that his goal? The gut-shot deer appears.
      </p>
      <p>
        This is the type of film that puts the lie to all of film, because the
        project of film is to apply convention to what is inherently
        unconventional, form to the formless. There is beauty in doing that, but
        it also leans into humanity&apos;s proclivity towards anthropomorphizing
        wild nature, seeing faces where there are none.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, March 2026" />
    </BlogPage>
  );
}
