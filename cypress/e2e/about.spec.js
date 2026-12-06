describe("About", () => {
  before(() => {
    cy.visit("/about");
  });

  it("should render About page", () => {
    cy.get('[data-cy="about-page"]').should("be.visible");
  });

  // The page hides a section when its upstream feed returns nothing, so the
  // assertion follows the API instead of assuming the data is there.
  const feedSection = (heading, url) => {
    it(`should render ${heading} section in step with its feed`, () => {
      cy.request({ url, failOnStatusCode: false }).then(({ body }) => {
        if (Array.isArray(body) && body.length > 0) {
          cy.contains(heading).scrollIntoView();
          cy.contains(heading).should("be.visible");
        } else {
          cy.contains(heading).should("not.exist");
        }
      });
    });
  };

  feedSection("Recent Books", "/api/v1/books");
  feedSection("Recent Films", "/api/v1/films?min_rating=2");
  feedSection("Recent Music", "/api/v1/music?limit=6");

  // The toggle lives in Nav, so it reaches every page with a header. Kept
  // last: it leaves a stored preference behind and testIsolation is off.
  it("should re-theme the page from the toggle in the nav", () => {
    cy.window().then((win) => {
      win.localStorage.removeItem("theme-preference");
      win.document.documentElement.removeAttribute("data-theme");
    });
    cy.reload();

    cy.get("nav button").click(); // system -> light
    cy.get("nav button").click(); // light -> dark
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get("body").should(($body) => {
      expect(getComputedStyle($body[0]).backgroundColor).to.equal(
        "rgb(26, 26, 26)",
      );
    });

    cy.window().then((win) => {
      win.localStorage.removeItem("theme-preference");
      win.document.documentElement.removeAttribute("data-theme");
    });
  });
});
