describe("Guidebook", () => {
  before(() => {
    cy.visit("/guidebook");
  });

  it("should render Guidebook page", () => {
    cy.get('[data-cy="guidebook-page"]').should("be.visible");
  });

  // The page's whole premise is that a subtree can carry its own theme. If
  // light-dark() ever stops resolving against the pane's color-scheme, every
  // specimen silently collapses to one theme and the page starts lying.
  it("should resolve tokens per pane, not per page", () => {
    // data-pane marks a specimen pane. Matching on data-theme alone would
    // also catch the token table's cells, which have no background to compare.
    cy.get('[data-pane="light"]').first().then(([light]) => {
      cy.get('[data-pane="dark"]').first().then(([dark]) => {
        const bg = (el) => getComputedStyle(el).backgroundColor;
        expect(bg(light)).to.equal("rgb(255, 255, 255)");
        expect(bg(dark)).to.equal("rgb(26, 26, 26)");
      });
    });
  });

  // A swatch prints the color it measured off a probe, so an empty or
  // unresolved cell means the reader is being shown nothing.
  it("should print resolved hex values in the color table", () => {
    cy.contains("th", "Token")
      .parents("table")
      .within(() => {
        cy.contains("code", "--color-accent")
          .parents("tr")
          .find("code")
          .should(($codes) => {
            const hexes = [...$codes]
              .map((el) => el.textContent.trim())
              .filter((text) => text.startsWith("#"));
            expect(hexes).to.have.length(2);
            expect(hexes[0]).to.not.equal(hexes[1]);
          });
      });
  });

  // The scale tables print measured values too. A blank cell would mean the
  // token was deleted from global.css and the page is documenting nothing.
  it("should print resolved values for the spacing, radius and type scales", () => {
    // Scoped to the scale tables: these token names also appear in the prose
    // and in the ruler below them.
    const resolved = (token) =>
      cy
        .get('[data-cy="scale-table"]')
        .contains("code", token)
        .parents("tr")
        .find("td")
        .eq(1)
        .invoke("text")
        .then((text) => text.trim());

    resolved("--space-2").should("equal", "8px");
    resolved("--radius-md").should("equal", "8px");
    resolved("--text-chrome").should("equal", "13px");
    // The CSS pipeline drops the leading zero, so the page prints what the
    // browser has (.2s) rather than what global.css says (0.2s).
    resolved("--motion-base").should("match", /^0?\.2s$/);
  });

  // The contrast table measures the palette off probes, so an unmeasured cell
  // means the probes never resolved and the page is reporting nothing. The
  // body-text row is also the one pair the whole palette rests on.
  it("should measure a contrast ratio for every pair", () => {
    cy.get('[data-cy="contrast-table"] tbody tr').each(($row) => {
      cy.wrap($row)
        .find("td")
        .not(":first")
        .each(($cell) => {
          expect($cell.text().trim()).to.match(/^\d+\.\d\d:1 (AA|under AA)$/);
        });
    });

    // Body text and both link colors owe AA in both themes. Selected text is
    // the one pair still under it, recorded as such in the lint script.
    ["Body text", "Links", "Hovered links"].forEach((pair) => {
      cy.get('[data-cy="contrast-table"]')
        .contains("td", pair)
        .parents("tr")
        .find("td")
        .not(":first")
        .each(($cell) => {
          expect(parseFloat($cell.text()), pair).to.be.at.least(4.5);
          expect($cell.text()).to.not.contain("under AA");
        });
    });
  });

  it("should link every table-of-contents entry to a section on the page", () => {
    cy.get('nav[aria-label="Guidebook sections"] a').each(($link) => {
      const id = $link.prop("hash").slice(1);
      cy.get(`#${id}`).should("exist");
    });
  });

  // The toggle writes data-theme on <html>, which only means anything because
  // the token block is repeated for [data-theme]. It went unnoticed that
  // nothing read the attribute, so this pins the wiring down. Kept last: it
  // leaves a stored preference behind, and testIsolation is off.
  it("should re-theme the page from the theme toggle", () => {
    cy.window().then((win) => {
      win.localStorage.removeItem("theme-preference");
      win.document.documentElement.removeAttribute("data-theme");
    });
    cy.reload();

    // system -> light
    cy.contains("h2", "Theme toggle")
      .parent()
      .find("button")
      .first()
      .click();
    cy.get("html").should("have.attr", "data-theme", "light");
    cy.get("body").should(($body) => {
      expect(getComputedStyle($body[0]).backgroundColor).to.equal(
        "rgb(255, 255, 255)",
      );
    });

    // light -> dark
    cy.contains("h2", "Theme toggle")
      .parent()
      .find("button")
      .first()
      .click();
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
