import BlogPage from "@core/blog-page";
import { Edited, ProvenanceKey } from "@core/provenance";
import { ReactNode } from "react";

export const meta: Meta = {
  published: true,
  publishedAt: "2024-09-29",
  summary:
    "Every decision Lumet made in 12 Angry Men was in service of the story being told.",
  tags: ["film"],
  title: "Sidney Lumet May Be the Most Humble Director",
};

export default function TwelveAngryMen(): ReactNode {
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
        Sidney Lumet may be one of the most humble directors in history, never
        even thinking to inject his own style or calling card into his films.
        All the decisions he made <Edited>in 12 Angry Men</Edited> were in
        service of the story being told. I’m not sure if there’s much of him in
        these at all.
      </p>
      <blockquote>
        <p>
          “I’m sick and tired of facts; you can twist them any way you like.”
        </p>
      </blockquote>
      <p>
        The second knife coming out: great. The L-train bit: great.{" "}
        <Edited>It’s all in the room, and all Henry Fonda.</Edited>
      </p>
      <p>
        I can’t think of any other reason why Lumet isn’t discussed as much as
        other directors, despite making some of the best films ever made. He
        belongs in that pantheon.
      </p>
      <ProvenanceKey source="my notes and Letterboxd review, September 2024" />
    </BlogPage>
  );
}
