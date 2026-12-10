import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: false,
  publishedAt: "2026-11-06",
  summary: "A quick mental trick for converting yen while standing at a register.",
  title: "Two Thirds of a Penny",
};

export default function TwoThirdsOfAPenny(): ReactNode {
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
        In Japan I figured out a quick mental trick to do the currency
        conversion. I think it was <Edited>that</Edited> 1 yen is 2/3 of a
        penny.
      </p>
      <p>
        <Added>
          Converting to dollars means dividing big numbers in your head.
          Converting to pennies is a multiplication you can do at the register.
        </Added>{" "}
        <Edited>
          Considering money in pennies instead of dollars was too much for some
          people, but
        </Edited>{" "}
        just round to something easier to handle and get a range. It&apos;s
        usually enough.
      </p>
      <ProvenanceKey source="my messages, November 6, 2026" />
    </BlogPage>
  );
}
