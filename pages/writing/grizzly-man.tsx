import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2025-11-15",
  summary:
    "Herzog lets us study, or at least gawk at, a man who overdosed on peering into the void.",
  tags: ["film"],
  title: "Grizzly Man Is the Shield of Perseus",
};

export default function GrizzlyMan(): ReactNode {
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
        Herzog crafted this film like the shield of Perseus, diluting the
        cursed events through refraction in such a way that we can study, or at
        least gawk, at them.
      </p>
      <p>
        Like Treadwell, you can feel Herzog being drawn to the void for
        answers: &ldquo;I discover no kinship, no understanding, no
        mercy.&rdquo; He sees a man who overdosed on peering into it and takes a
        hit himself. No moment captures this better than when we&apos;re
        watching him listen to the audio tape from Treadwell&apos;s final
        moments: &ldquo;I think you should not keep it. You should destroy
        it.&rdquo; Notable that we see him listening to the audio, but we never
        hear it ourselves.
      </p>
      <p>
        This was my first Herzog, yet this was so competently made that I
        didn&apos;t believe for an instant that the interviews being shot like a
        man investigating and even admiring wild animals were anything but
        intentional. It&apos;s not a doc that asks you to sympathize with the
        subject, just to gawk alongside Werner. It was like seeing an alien
        society at times, for sure.
      </p>
      <h2 id="the-void">The Void</h2>
      <p>
        <Edited>Herzog has a</Edited> fascination with people who overdose on
        staring into the void. He might love them, or at least is awed by them.
        Like someone searching for a cursed tape to get a hit, to safely witness
        it. Like seeing Medusa&apos;s reflection in the shield.
      </p>
      <p>
        I&apos;ve always known Herzog as being cartoonishly bleak. What he seems
        to confirm for himself here is a discovery of&hellip; nothing.
        Uncaring, violent nature.
      </p>
      <p>
        It struck me that we will never see Tim&apos;s footage outside of
        Werner&apos;s powerful reframing of it, in a way that I&apos;m not sure
        Tim would have appreciated.
      </p>
      <p>
        I&apos;ve been debating watching all of Herzog&apos;s films since I
        loved Grizzly Man so much. The Fire Within is basically Grizzly Man,
        except volcanoes instead of bears.
      </p>
      <ProvenanceKey source="my notes, Letterboxd review and messages, November 2025" />
    </BlogPage>
  );
}
