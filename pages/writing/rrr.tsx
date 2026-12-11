import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-12-19",
  summary:
    "Tigers, wolves, Naatu Naatu, and the scenes in RRR that only hit on a rewatch.",
  tags: ["film"],
  title: "RRR Is Way Too Ambitious",
};

export default function RRR(): ReactNode {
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
        The thing about RRR is that it&apos;s way, way, <i>way</i> too
        ambitious. The animal attack scene is bursting at the seams to the point
        where you can&apos;t help but cheer for what&apos;s happening in the
        scenes, and behind them. <Added>And yet it totally pulls it off.</Added>{" "}
        The movie is off-the-wall bonkers, which could&apos;ve been enough, but
        it also feels&hellip; important? Like Everything Everywhere, it kinda
        does everything and lets itself get weird but also has depth in what
        it&apos;s communicating and commemorating.
      </p>
      <p>
        <Edited>What makes it work is that</Edited> there&apos;s not a single
        lazy detail. Take the incredible insert shots, like when Ram catches
        Bheem with the thread. There&apos;s a wild shot of just his arm, with
        the thread wrapping around it in the most visually satisfying way.
        Everything is in service of the image, and a lot of it is there
        specifically for consecutive viewings.
      </p>
      <p>
        <Edited>
          Take the tiger. Bheem, the Gond hero, is introduced
        </Edited>{" "}
        with blood dripping down his face, facing a tiger, a mighty hunter,
        after a long chase. <Edited>At the climax,</Edited> Governor Scott has
        his wife&apos;s blood dripping down his face, facing Bheem, who has spent
        much of the movie chasing <i>him</i> down (&ldquo;The shepherd has come
        to Delhi to begin his hunt.&rdquo;). The tiger chasing Bheem
        represents&hellip; he himself. Bheem&apos;s friend Lacchu literally
        refers to him as a tiger during the interrogation scene: &ldquo;A dog
        can never outrun a tiger.&rdquo; Bheem spends a pivotal scene with
        stripes on his face and stabs Ram with makeshift claws. It&apos;s all
        there.
      </p>
      <blockquote>
        <p>
          &ldquo;Bheem. How long do we hunt these jackals? Let&apos;s hunt down
          the lion!&rdquo;
        </p>
      </blockquote>
      <p>
        Note that tigers are native to India. Lions are not.
      </p>
      <p>
        <Edited>
          And Ram, the police officer working for the British, is the wolf.
        </Edited>{" "}
        The wolf at the beginning only makes sense after you know Ram&apos;s
        true goal. He&apos;s called a dog, a domesticated wolf, before his true
        aims are revealed. Dog equals domesticated; that&apos;s the
        misunderstanding. And he punches out a tiger, which has represented
        Bheem throughout the movie. Awesome moment, but also symbolic.
      </p>
      <p>
        <Edited>The rest of Ram&apos;s performance pays off the same way.</Edited>{" "}
        He has a few reactions that are confusing the first time around but
        hit so hard after that. &ldquo;It was nothing. I just remembered
        something.&rdquo; What a look he gives. When he is handed a gun from the
        armory, it is displayed with so much import, but you have no idea why
        the first time.
      </p>
      <p>
        <Edited>Even the public flogging gets paid off.</Edited> Scott&apos;s
        wife, Catherine, ends up wrapped in barbed wire, not unlike the whip she
        demands be used on Bheem. The music describes the flogging as
        &ldquo;blood dripping down Mother Earth&apos;s forehead,&rdquo; a
        direct callback to the introduction of Bheem. In that scene, the
        dripping blood is used to gather animals for a rescue mission. In this
        one, you see the people band together to break through barriers and
        literally bite and claw at the British soldiers.
      </p>
      <p>
        <Edited>Underneath all of it is the friendship.</Edited> Love the way
        that Ram and Bheem&apos;s communication is often unspoken. It literally
        starts with hand gestures and later includes the rhythm of Naatu Naatu,
        which becomes a shared heartbeat that links them. Genius shorthand. The
        song literally saves Ram&apos;s life twice. <Edited>As S. S. Rajamouli
        puts it in RRR: Behind &amp; Beyond:</Edited>
      </p>
      <blockquote>
        <p>
          &ldquo;Once you are real, real good, true friends, you don&apos;t
          need to look at each other to understand what the other is going to
          do or to understand the other&apos;s mind, heart, or body
          language.&rdquo;
        </p>
      </blockquote>
      <p>
        Watching this in the theater with friends and a crowd around you
        whooping and whistling is one hundred times better than watching it at
        home. And I already thought it was perfect.
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, June 2022 to February 2026" />
    </BlogPage>
  );
}
