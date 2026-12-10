import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-05-06",
  summary:
    "The run through Endgame is still an unparalleled accomplishment. Then Marvel got stretched way too thin.",
  tags: ["film"],
  title: "What Marvel Lost",
};

export default function WhatMarvelLost(): ReactNode {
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
        The run through Endgame is still an unparalleled accomplishment. The
        fact that they didn&apos;t fall apart at any step of the way before that
        is really something. The road to Endgame is still more impressive due to
        the insane amount of corporate patience that simply doesn&apos;t exist
        anywhere else.
      </p>
      <p>
        <Edited>Marvel was</Edited> a studio that had a winning formula and
        suddenly got stretched way too thin.
      </p>
      <h2 id="what-happened">What Happened</h2>
      <p>
        Streaming stretched them way too thin, quality was going to take a hit,
        then the pandemic scrambled all the productions. <Edited>It</Edited>{" "}
        busted their whole machine. I still theorize that Chapek was chosen as
        the ideal fall guy.
      </p>
      <p>
        <Added>When Marvel finally admitted</Added>{" "}
        <Edited>
          it had put out &ldquo;well over 100 hours of stories&rdquo; since
          Endgame, &ldquo;in half the time. That&apos;s too much,&rdquo;
        </Edited>{" "}
        <Edited>that was</Edited> EXACTLY how I framed the issue.
      </p>
      <p>
        I think Marvel built a legit reality distortion field that resulted in
        people simply wanting to like them.
      </p>
      <h2 id="the-unfair-part">The Unfair Part</h2>
      <p>
        I really am frustrated with Disney for tying their diversity campaign
        with a severe drop in quality. It SUCKS that as soon as the Marvel
        heroes were less white, the films got precipitously worse. They&apos;ve
        done even less than nothing to capitalize on the success of Black
        Panther.
      </p>
      <h2 id="what-could-have-worked">What Could Have Worked</h2>
      <p>
        Spider-Verse literally trained us all to accept the idea of alt origin
        stories, but that&apos;s also one of the best movies ever.{" "}
        <Edited>Sony Animation should be</Edited> leading the charge on this
        universe. They&apos;re literally claiming to do &ldquo;the
        multiverse,&rdquo; and yet everything looks the same. Like, GO FOR IT.
      </p>
      <ProvenanceKey source="my messages, November 2023 to January 2026" />
    </BlogPage>
  );
}
