import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: false,
  publishedAt: "2026-11-11",
  summary:
    "Relative to the 1800s, we already live in the world automation was supposed to deliver.",
  title: "We Already Live in the Automated Future",
};

export default function WeAlreadyLiveInTheAutomatedFuture(): ReactNode {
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
          The usual pitch is that automation is coming for the work, so
          we&apos;ll need something like universal basic income to live.
        </Added>{" "}
        <Edited>In my opinion,</Edited> we already live in the world{" "}
        <Edited>people are describing</Edited>, relative to, say, the 1800s. So much is
        automated away that we do actually have the luxury of educating our
        youth and having weekends.
      </p>
      <p>
        Thanks to labor power, we&apos;ve been able to find those things most
        valuable to us to fill that time. So most of what stymies us as a
        society is manufactured to keep labor down and prop up the oligarchy.
      </p>
      <h2 id="ubi-vs-ubs">UBI vs. UBS</h2>
      <p>
        <Edited>And</Edited> UBI doesn&apos;t cover health emergencies.{" "}
        <Edited>Universal basic services</Edited> in the form of Medicare for
        All <Edited>do</Edited>.
      </p>
      <ProvenanceKey source="my messages, November 11, 2026" />
    </BlogPage>
  );
}
