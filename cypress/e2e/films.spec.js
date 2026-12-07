describe("Films", () => {
  before(() => {
    cy.visit("/films");
  });

  it("should render Films page", () => {
    cy.contains("h1", "Films").should("be.visible");
  });

  // Letterboxd is RSS, so its timestamps are RFC 822 ("Mon, 7 Dec 2026
  // 13:40:49 +1300"), not ISO. date-fns' parseISO rejects that shape, and the
  // Invalid Date it returned threw out of format() — which unmounted the
  // whole page rather than blanking one dateline. The reviews arrive from
  // SWR, so the throw happened on the re-render after they did: the heading
  // still being here afterwards is the actual regression check.
  it("should survive the feed's RFC 822 timestamps", () => {
    cy.wait(3000);
    cy.contains("h1", "Films").should("be.visible");

    cy.get("body").then(($body) => {
      const dates = [...$body.find('[data-cy="ticket-date"]')];
      if (!dates.length) {
        // The Letterboxd API may not answer on a preview deploy.
        cy.log("no reviews loaded; nothing to check");
        return;
      }
      dates.forEach((date) => {
        expect(date.textContent.trim()).to.match(
          /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/,
        );
      });
    });
  });
});
