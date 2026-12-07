import { projectLinks } from "@data/links";
import posts from "@data/posts";

describe("Classic home", () => {
  before(() => {
    cy.visit("/classic");
  });

  it.skip("should render posts", () => {
    posts.slice(0, 5).map((post) => {
      cy.contains(post.title);
    });
  });

  it("should render Projects section", () => {
    cy.contains("Projects").scrollIntoView().should("be.visible");
  });

  it("should render projects", () => {
    projectLinks.map((project) => {
      cy.contains(project.title);
    });
  });

  // Feed images are a long tail of one-off source images, and Vercel bills
  // image optimization per transformation. Once the allowance runs out
  // /_next/image answers 402 and the picture just goes missing, so remote
  // images have to reach the browser without passing through it.
  it("should load remote images without the optimizer", () => {
    cy.get("img").should("have.length.greaterThan", 3);
    cy.get("img").should(($imgs) => {
      const optimizedRemote = [...$imgs]
        .map((img) => img.getAttribute("src") || "")
        .filter(
          (src) =>
            src.startsWith("/_next/image") &&
            /url=https?%3A/i.test(src),
        );
      expect(optimizedRemote, "remote images sent to /_next/image").to.be.empty;
    });
  });

  it("should render Illustrations section", () => {
    // Illustrations depend on Dribbble API — may not load on preview deploys
    cy.get("body").then(($body) => {
      if ($body.text().includes("Illustrations")) {
        cy.contains("Illustrations").scrollIntoView().should("be.visible");
      }
    });
  });
});
