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
        scenes, and behind them. <Added>And yet he totally pulls it off.</Added>
      </p>
      <p>
        The movie is off-the-wall bonkers, which could&apos;ve been enough, but
        it also feels&hellip; important? Heartfelt, funny, etc. Like Everything
        Everywhere, it kinda does everything and lets itself get weird but also
        has depth in what it&apos;s communicating and commemorating. Everyone
        in this movie is having a blast.
      </p>
      <h2 id="tigers-and-wolves">Tigers and Wolves</h2>
      <p>
        There may be nothing to this, but I noticed two parallel shots: Bheem&apos;s
        introduction, when he has blood dripping down his face, and Scott&apos;s
        demise, when his wife&apos;s blood is dripping down his face. Bheem ends
        up facing a tiger, a mighty hunter, after a long chase. In the parallel
        scenario, Scott is facing Bheem, who has spent much of the movie chasing{" "}
        <i>him</i> down (&ldquo;The shepherd has come to Delhi to begin his
        hunt.&rdquo;). The tiger chasing Bheem represents&hellip; he himself.
      </p>
      <blockquote>
        <p>
          &ldquo;Bheem. How long do we hunt these jackals? Let&apos;s hunt down
          the lion!&rdquo;
        </p>
      </blockquote>
      <p>
        Note that tigers are native to India. Lions are not. Lacchu literally
        refers to Bheem as a tiger during the interrogation scene: &ldquo;A dog
        can never outrun a tiger.&rdquo; Bheem spends a pivotal scene with
        stripes on his face and stabs Ram with makeshift claws. It&apos;s all
        there.
      </p>
      <p>
        <Edited>So is Ram a wolf?</Edited> Thought about it more, and the wolf
        at the beginning is totally Ram. It only makes sense after you know
        Ram&apos;s true goal. Ram is called a dog, a domesticated wolf, before
        his true aims are revealed. Dog equals domesticated; that&apos;s the
        misunderstanding. And he punches out a tiger, which has represented
        Bheem throughout the movie. Awesome moment, but also symbolic.
      </p>
      <h2 id="a-shared-heartbeat">A Shared Heartbeat</h2>
      <p>
        Love the way that Ram and Bheem&apos;s communication is often unspoken.
        It literally starts with hand gestures and later includes the rhythm of
        Naatu Naatu, which becomes a shared heartbeat that links them. Genius
        shorthand. The song literally saves Ram&apos;s life twice.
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
        <Edited>That&apos;s S. S. Rajamouli in RRR: Behind &amp; Beyond</Edited>,
        which legit brought me to tears. So many clever tricks to pull off the
        epic scenes, like the LED light animals.
      </p>
      <h2 id="for-consecutive-viewings">For Consecutive Viewings</h2>
      <p>
        <Edited>I&apos;ve noted</Edited> all the Ram scenes that are there specifically for
        consecutive viewings. He has a few reactions that are confusing the
        first time around but hit so hard after that. &ldquo;It was nothing. I
        just remembered something.&rdquo; What a look he gives. When he is
        handed a gun from the armory, it is displayed with so much import, but
        you have no idea why the first time.
      </p>
      <p>
        <Edited>The public flogging pays off at the climax, too.</Edited>{" "}
        Catherine is wrapped in
        barbed wire, not unlike the whip she demands be used on Bheem. The music
        describes the flogging as &ldquo;blood dripping down Mother Earth&apos;s
        forehead,&rdquo; a direct callback to the introduction of Bheem. In that
        scene, the dripping blood is used to gather animals for a rescue
        mission. In this one, you see the people band together to break through
        barriers and literally bite and claw at the British soldiers.
      </p>
      <p>
        I was really appreciating all the incredible insert shots, like when Ram
        catches Bheem with the thread. There&apos;s a wild shot of just his arm,
        with the thread wrapping around it in the most visually satisfying way.
        Everything is in service of the image. Not a single lazy detail.
      </p>
      <p>
        Watching this in the theater with friends and a crowd around you
        whooping and whistling is one hundred times better than watching it at
        home. And I already thought it was perfect.
      </p>
      <ProvenanceKey source="my notes and Letterboxd reviews, June 2022 to February 2026" />
    </BlogPage>
  );
}
