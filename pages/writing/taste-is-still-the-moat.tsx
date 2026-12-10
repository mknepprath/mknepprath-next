import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-11-06",
  summary:
    "When every phone got a camera, the moat was still taste, discernment and vision.",
  tags: ["ai", "film"],
  title: "Taste Is Still the Moat",
};

export default function TasteIsStillTheMoat(): ReactNode {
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
        When every phone got a camera, the number of photographs generated
        increased <Edited>100,000x</Edited>. The number of skilled photographers
        generating good, beautiful art increased as well. They had a tool that
        was previously out of reach to them. But just having the tool
        doesn&apos;t mean everyone with a phone became <Edited>an</Edited>{" "}
        expert photographer. Maybe that number increased 10x.
      </p>
      <p>
        The &ldquo;moat&rdquo; was and is still taste, discernment and vision.
      </p>
      <p>
        To further extend the metaphor, the camera has now become a tool for
        accessing links through QR codes, scanning text, tracking receipts,
        etc. It&apos;s a workhorse for more people than it is a creative tool.
        And that&apos;s fine.
      </p>
      <p>
        <Added>Generative AI is on the same curve.</Added> For actual artists,
        using AI to create something interesting or useful still requires their
        different skills and talents, or at least taste. People will use these
        tools to make interesting things, with actual thought put into it.
      </p>
      <h2 id="market-fit-isnt-the-point">Market Fit Isn&apos;t the Point</h2>
      <p>
        When we&apos;re talking about creative fields, looking for &ldquo;market
        fit&rdquo; debases the artistic value. It&apos;s been an ongoing battle
        in the film industry even before AI. The move to franchise everything
        has been very lucrative, but has resulted in a lot of terrible movies.
      </p>
      <p>
        All the Disney live-action remakes have come out of this. Alice is where
        Disney (and all other studios) learned that live-action remakes are
        incredibly, consistently profitable. They found market fit, made a
        billion per film, yet they have no lasting cultural impact and
        are&hellip; junk.
      </p>
      <ProvenanceKey source="my messages, December 2023 to November 2026" />
    </BlogPage>
  );
}
