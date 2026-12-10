import BlogPage from "@core/blog-page";
import { Added, Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2026-09-17",
  summary:
    "UI-manipulating agents are a hack for the fact that APIs aren't as robust as they should be yet.",
  tags: ["ai"],
  title: "Screen-Scraping Agents Are a Stopgap",
};

export default function ScreenScrapingAgents(): ReactNode {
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
          Agents that click through apps by reading screenshots and moving the
          mouse are everywhere right now.
        </Added>{" "}
        I think the UI manipulation stuff is a hack for the fact that APIs
        aren&apos;t as robust as they should be yet (sometimes purposely, for
        security/lock-in reasons, of course).
      </p>
      <p>
        It&apos;s absolutely necessary for now. But <Edited>it</Edited> will
        not be a part of the story as these things get more efficient. Except
        for human hand-off stuff.
      </p>
      <ProvenanceKey source="my messages, September 17, 2026" />
    </BlogPage>
  );
}
