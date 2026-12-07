describe('Writing', () => {
  before(() => {
    cy.visit('/writing')
  })

  it('should render Writing page', () => {
    cy.get('[data-cy="writing-page"]').should('be.visible')
  })

  // The newsprint palette used to sit behind prefers-color-scheme, which the
  // toggle can't reach. It now goes through light-dark(), so pinning a theme
  // has to move it. Kept last: it leaves a stored preference and
  // testIsolation is off.
  it('should repaint the newsprint palette from the theme toggle', () => {
    cy.window().then((win) => {
      win.localStorage.removeItem('theme-preference')
      win.document.documentElement.removeAttribute('data-theme')
    })
    cy.reload()

    const pageBackground = () =>
      cy
        .get('[data-page="blog"]')
        .then(([el]) => getComputedStyle(el).backgroundColor)

    cy.get('html').invoke('attr', 'data-theme', 'light')
    pageBackground().should('equal', 'rgb(244, 241, 235)')

    cy.get('html').invoke('attr', 'data-theme', 'dark')
    pageBackground().should('equal', 'rgb(42, 40, 32)')

    // The page's own type turns over with it, which is the part the media
    // query got wrong: dark ink on dark newsprint.
    cy.get('[data-cy="writing-page"] h1, [data-cy="writing-page"]')
      .first()
      .should(($el) => {
        const { color } = getComputedStyle($el[0])
        expect(color).to.not.equal('rgb(42, 34, 24)')
      })

    cy.window().then((win) => {
      win.localStorage.removeItem('theme-preference')
      win.document.documentElement.removeAttribute('data-theme')
    })
  })

  // A post page renders nothing for prev/next; the only way between posts is
  // the arrow keys, and the component that binds them renders null, so
  // nothing on the page would reveal it had stopped working.
  it('should move between posts with the arrow keys', () => {
    cy.visit('/writing')

    // The binding lives in an effect, so a key pressed before the post page
    // hydrates is dropped. Press again until it lands rather than guessing at
    // a wait; a reader holding the key down does the same thing.
    const press = (key, target, attempts = 20) => {
      cy.window().then((win) => {
        win.document.body.dispatchEvent(
          new win.KeyboardEvent('keydown', { key, bubbles: true })
        )
      })
      cy.location('pathname').then((pathname) => {
        if (pathname !== target) {
          if (attempts === 0) throw new Error(`${key} never reached ${target}`)
          cy.wait(100)
          press(key, target, attempts - 1)
        }
      })
    }

    cy.get('a[href^="/writing/"]')
      .then(($links) => [...$links].map((link) => link.getAttribute('href')))
      .then(([newest, older]) => {
        cy.visit(newest)

        // Right goes back in time: the list is newest first.
        press('ArrowRight', older)
        cy.location('pathname').should('equal', older)

        press('ArrowLeft', newest)
        cy.location('pathname').should('equal', newest)
      })
  })
})
