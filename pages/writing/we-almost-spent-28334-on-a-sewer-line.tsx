import BlogPage from "@core/blog-page";
import { Added, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-10-17",
  summary:
    "A camera inspection said replace it. A second crew cleared it.",
  title: "We Almost Spent $28,334 on a Sewer Line",
};

export default function WeAlmostSpentOnASewerLine(): ReactNode {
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
        <Added>
          The first company sent a camera down our sewer line and found roots,
          broken clay, separated pipe and reverse pitch. Their verdict: it
          couldn&apos;t be repaired. Full excavation and replacement, $28,334.
        </Added>
      </p>
      <p>
        <Added>Before agreeing to dig up the yard, we asked:</Added>
      </p>
      <ul>
        <li>How wide is the trench expected to be?</li>
        <li>
          Do the sanitary sewer, storm sewer and water line all run down to the
          street together, and is there a chance of damaging the others while
          replacing the sanitary sewer?
        </li>
        <li>
          What do you expect to see while digging, and what measures are taken
          to prevent unnecessary damage to the surrounding area?
        </li>
      </ul>
      <p>
        We had a different crew come out to get a second quote for the sewer
        line replacement, since the cost was quite high. Unexpectedly for us,
        this crew was able to fully clear the line and recommended having it
        cleared every 1–2 years.
      </p>
      <p>
        <Added>
          Get a second quote, and ask whether clearing is an option before
          anyone starts digging.
        </Added>
      </p>
      <ProvenanceKey source="my messages and notes, October 6–17, 2026" />
    </BlogPage>
  );
}
