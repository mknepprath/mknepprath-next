import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-10-04",
  summary:
    "Powell made The Red Shoes, then turned the camera on himself.",
  tags: ["film"],
  title: "Peeping Tom Is a Darker Red Shoes",
};

export default function PeepingTom(): ReactNode {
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
        I went into this completely ignorant, and the first film that came to
        mind was <i>The Red Shoes</i>. When Mark Lewis&apos;s neighbor visited,
        I was like, why does this feel like an even darker Red Shoes? Then Moira
        Shearer herself appeared, and I transcended through the ceiling.
      </p>
      <p>
        What a film! Imagine making <i>The Red Shoes</i>, then creating a
        spiritual sequel where you turn the camera on yourself, only to be
        roundly rejected for it. Director Michael Powell voices Mark&apos;s
        father. We literally hear his father&apos;s voice at times. Speaking of
        stand-ins, does Powell see Mark as a stand-in for himself? I have to
        imagine that hurt a bit. Time has finally caught up with it. It rules.
      </p>
      <h2 id="a-life-condensed">A Life Condensed</h2>
      <p>
        We&apos;re watching his father&apos;s film with the neighbor. The
        horror of seeing a life condensed. Granted, there were odd, weird, bad
        events, but there is horror in seeing it compressed. It also plays like
        his origin story as a villain, like he was handed a signature weapon.
        The child on camera is him, now pointing the camera at them from the
        screen.
      </p>
      <blockquote>
        <p>&ldquo;Whatever I photograph, I always lose.&rdquo;</p>
      </blockquote>
      <p>
        <Added>And the trauma of being on set is all over it:</Added>
      </p>
      <ul>
        <li>A giant camera comes down on him as he cowers.</li>
        <li>
          &ldquo;I&apos;m familiar with that kind of terror. This is something
          new to me. But what?&rdquo; A camera.
        </li>
        <li>
          An officer points the camera at him: &ldquo;Gotcha.&rdquo;
        </li>
        <li>
          Her mom rules. She scares him.{" "}
          <Edited>Her daughter is</Edited> de-fanging him before
          their date without knowing it.
        </li>
        <li>&ldquo;It&apos;s only a camera!&rdquo; &ldquo;Only??&rdquo;</li>
        <li>Milk, once again confirmed creepiest drink.</li>
      </ul>
      <ProvenanceKey source="my notes, Letterboxd review and messages, October 2024" />
    </BlogPage>
  );
}
