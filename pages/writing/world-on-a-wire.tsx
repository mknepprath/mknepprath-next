import BlogPage from "@core/blog-page";
import { ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-07-04",
  summary:
    "A 1973 German sci-fi film that accurately predicted the dehumanizing effect of social media.",
  tags: ["film"],
  title: "World on a Wire Hit Like a Ton of Bricks",
};

export default function WorldOnAWire(): ReactNode {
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
        This film from 1973 (and the book before it) so accurately realizes the
        alienating and dehumanizing effect of social media on a population.
        Starting in college with Facebook and then Twitter, many of my
        connections could be viewed as &ldquo;mere circuits&rdquo;: people,
        entire communities even, that I&apos;ve only interacted with digitally.
      </p>
      <blockquote>
        <p>
          &ldquo;10,000 people. They&apos;re people, aren&apos;t they?&rdquo;
          <br />
          &ldquo;As you like. To us they&apos;re mere circuits.&rdquo;
        </p>
      </blockquote>
      <p>
        We follow Stiller through the entire social media journey, thinking
        he&apos;s above it and then realizing he&apos;s just another digital
        entity himself, culminating in his escape into physical reality, where
        he can only exclaim, &ldquo;I am. I am.&rdquo; He sees them as
        programs, thinks little of them, until his world collapses when he
        realizes he is one. An ant. And simulated reality is after him: she gets
        crushed by bricks, and then he grabs the lighter she said she
        didn&apos;t have. The bricks were following him.
      </p>
      <p>
        And now, a step beyond. World on a Wire imagines a universe in which
        people are disappeared on a whim by a megalomaniac, a technical director
        who went mad with power. The rich are in control, out of reach, able to
        delete anyone at the press of a button. The film opens with a character
        who has become awake to the system they&apos;re living within, being
        completely erased from existence.
      </p>
      <p>
        As a German film, it&apos;s clear where these fascistic ideas
        originated, but to tie it to technology here terrifyingly links it to
        today, where we now see similar systems at work: innocent people,
        dehumanized, being kidnapped off the street and deported at the word of
        a tyrant. &ldquo;Disappeared.&rdquo; The fact that this film accurately
        portrayed how the power of social media would be harnessed to repeat
        history forty years before it existed and half a century before it
        fully curdled is a dark miracle.
      </p>
      <p>
        We&apos;ve productized and pocket-sized the Simulacron, and I&apos;ve
        had one on me my entire adult life. When I named my first iPhone
        &ldquo;Simulacron-4&rdquo; back in 2011, it was solely because I wanted
        to continue my theme of naming devices after sci-fi entities. I&apos;ve
        called my iPhone the Simulacron-[version #] since the first one.
        Suffice it to say, this hit like a ton of bricks.
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, July 2025" />
    </BlogPage>
  );
}
