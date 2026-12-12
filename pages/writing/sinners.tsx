import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-04-18",
  summary:
    "Sinners is about the ancestral power of music, and about the forces at play when Coogler makes his art.",
  tags: ["film"],
  title: "Sammie Is Coogler in Sinners",
};

export default function Sinners(): ReactNode {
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
        I never know if the allegory is being missed by most people, or if
        it&apos;s so obvious that it&apos;s not worth commenting on. In this
        case, it seems clear to me that Sammie
        <Edited>, the young blues guitarist,</Edited> is Ryan Coogler&apos;s
        stand-in character. This film is about the ancestral power of music, but
        it&apos;s also about the magic Coogler is able to spin through his art
        and the forces at play when he creates it. Is he making Black art, or
        Black-themed art for white people? This is a point of contention in the
        Black community that often arises in the music scene, but it was also a
        point of discussion when <i>Black Panther</i> came out, along with all
        the chatter about Afrofuturism at that time.
      </p>
      <p>
        The vampires in <i>Sinners</i> don&apos;t seek to kill; they seek
        assimilation. They don&apos;t want to stop Sammie&apos;s art, they want
        to consume it.
      </p>
      <p>
        The idea of &ldquo;passing&rdquo; is a big unspoken theme here as well.
        We have <Edited>Mary, played by Hailee Steinfeld,</Edited> welcomed by
        both factions in this film because she is one by blood but passes as the
        other. I think the idea that the Irish are the initial malevolent force
        also ties into this, since the Irish were at one point not considered
        white; they didn&apos;t &ldquo;pass.&rdquo; Once you pass, you are a
        blood-sucking, soul-sucking vampire. You have integrated; you are a part
        of the collective. It doesn&apos;t seem like such a bad idea as simply
        an idea, until you see it take the form of a blood-covered, fanged
        vampire.
      </p>
      <p>
        Which has me theorizing that the Irish aren&apos;t the villains, but the
        first victims. They are currently in the state that the rest of the
        victims end up in. They can even play their own music, receiving nods of
        approval from the still-living. But they&apos;ve been assimilated.
      </p>
      <p>
        When Sammie is told to drop the guitar at the end and refuses, that is
        Coogler saying he himself won&apos;t stop. Given that setting, it makes
        you wonder what personal conversations he&apos;s had with who.
      </p>
      <p>
        Perhaps the biggest cop-out is the ending, when most of the vampires get
        fried and the Klan is slaughtered. It&apos;s cathartic, but dishonest.
      </p>
      <p>
        <Edited>Still,</Edited> Coogler&apos;s made some of my favorite movies,
        yet I still didn&apos;t realize he had something like this in him. It
        has all the trappings of a blockbuster hit and the depth of the most
        intimate autobiography. He cashed that check!
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, April 2025 to March 2026" />
    </BlogPage>
  );
}
