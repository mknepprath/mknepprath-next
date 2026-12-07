import React from "react";

import A from "@core/a";
import Card from "@core/card";
import Footer from "@core/footer";
import Nav from "@core/nav";
import Page from "@core/page";
import ThemeToggle from "@core/theme-toggle";

import ContrastTable, { type Pair } from "@core/guidebook/contrast-table";
import Specimen from "@core/guidebook/specimen";
import TokenTable, { type Token } from "@core/guidebook/token-table";

import styles from "@core/guidebook/guidebook.module.css";

const COLOR_TOKENS: Token[] = [
  { name: "--color-text", usage: "Body text, headings, nav and footer links" },
  { name: "--color-bg", usage: "Page and card background" },
  { name: "--color-border", usage: "Hairlines, image and video borders" },
  { name: "--color-accent", usage: "Links, hovered card titles, progress bar" },
  { name: "--color-accent-hover", usage: "Link hover" },
  { name: "--color-selection", usage: "Text selection background" },
];

const SPACE_TOKENS: Token[] = [
  { name: "--space-1", usage: "Card title to description" },
  { name: "--space-2", usage: "Nav and toggle padding, inline gaps" },
  { name: "--space-3", usage: "Card padding, container gutter" },
  { name: "--space-4", usage: "Footer columns, meta blocks" },
  { name: "--space-5", usage: "Footer rows, section breaks" },
  { name: "--space-6", usage: "Footer top and bottom" },
];

const RADIUS_TOKENS: Token[] = [
  { name: "--radius-sm", usage: "Small chrome, inner thumbnails" },
  { name: "--radius-md", usage: "The default: cards, images, pre" },
  { name: "--radius-lg", usage: "Large panels" },
  { name: "--radius-round", usage: "Circles" },
];

const TYPE_TOKENS: Token[] = [
  { name: "--text-chrome", usage: "Nav links, theme toggle" },
  { name: "--text-caption", usage: "Datelines and meta" },
  { name: "--text-body", usage: "Body copy, set on <body>" },
  { name: "--text-title", usage: "h1" },
];

const MOTION_TOKENS: Token[] = [
  { name: "--motion-fast", usage: "Color changes: links, footer, lightbox chrome" },
  { name: "--motion-base", usage: "The default: lifts, rotates, card fades" },
  { name: "--motion-slow", usage: "Theme change on <body>, activity card fade" },
];

/**
 * The text pairs the palette produces. Measured in the browser, not listed
 * with a verdict typed in: see core/guidebook/contrast-table.tsx.
 */
const CONTRAST_PAIRS: Pair[] = [
  { what: "Body text", fg: "--color-text", bg: "--color-bg" },
  { what: "Links", fg: "--color-accent", bg: "--color-bg" },
  { what: "Hovered links", fg: "--color-accent-hover", bg: "--color-bg" },
  { what: "Selected text", fg: "--color-bg", bg: "--color-selection" },
];

const LAYOUT_TOKENS: Token[] = [
  { name: "--pageContentWidth", usage: "The reading column, 632px" },
  { name: "--mainPadding", usage: "Gutter that centers the column past 632px" },
];

/**
 * Page palettes, transcribed from css/global.css.
 *
 * Unlike every other value on this page these can't be read live: the rules
 * are written as `html:has([data-page="…"])`, so they only ever apply to the
 * document element and cannot be scoped to a sample. Treat global.css as the
 * source of truth and this table as a copy of it.
 */
const PAGE_THEMES = [
  ["photography", "Gallery", "#141210", "#e0dcd6", "Plus a soft-light noise wash"],
  ["grid", "Grid home", "#0e0e0e", "#e8e8e8", "Background only; tokens untouched"],
  ["video", "Screening room", "#111110", "#e0dcd6", "Near-black, slightly warm"],
  ["films", "Velvet lobby", "#1a0f0f", "#e0d6c8", "The only themed page with a hue"],
  ["blog", "Newsprint", "#f4f1eb", "#333333", "light-dark() to #2a2820, so the toggle reaches it"],
] as const;

/**
 * How each component gets its colors. Counted off the stylesheets.
 *
 * "tokens" reads the six color tokens and nothing else. "themed" keeps a
 * palette of its own — newsprint, polaroid, acrylic — but writes it through
 * light-dark(), so it still follows the theme. "fixed" is painted onto
 * something that isn't the page and must not follow it.
 */
const COVERAGE = [
  ["Card", "tokens", "4 tokens, no literals"],
  ["Footer", "tokens", "5 tokens, no literals"],
  ["Nav", "tokens", "3 tokens, no literals"],
  ["Now playing", "tokens", "3 tokens, no literals"],
  ["Theme toggle", "tokens", "2 tokens, no literals"],
  ["Reading progress", "tokens", "1 token, no literals"],
  ["Post cards", "themed", "8 tokens and 65 light-dark() pairs"],
  ["Blog page", "themed", "14 light-dark() pairs"],
  ["Hero", "fixed", "Sits on the parallax sky, which isn't themed"],
  ["Lightbox", "fixed", "Sits on its own opaque scrim"],
  ["Shot", "fixed", "Holographic foil, plus 4 tokens for the card itself"],
] as const;

const COVERAGE_STYLE = {
  tokens: styles.yes,
  themed: styles.partial,
  fixed: styles.no,
} as const;

const SECTIONS = [
  ["theming", "Theming"],
  ["color", "Color"],
  ["contrast", "Contrast"],
  ["page-themes", "Page themes"],
  ["typography", "Typography"],
  ["layout", "Layout"],
  ["shape", "Shape"],
  ["spacing", "Spacing"],
  ["motion", "Motion"],
  ["coverage", "Token coverage"],
  ["enforcement", "Enforcement"],
  ["nav", "Nav"],
  ["theme-toggle", "Theme toggle"],
  ["card", "Card"],
  ["links", "Links"],
  ["selection", "Selection"],
  ["footer", "Footer"],
  ["gaps", "Known gaps"],
] as const;

export default function Guidebook(): React.JSX.Element {
  return (
    <Page
      description="The design system behind mknepprath.com: tokens, foundations, and components, rendered live in both themes."
      title="Guidebook"
    >
      <article data-cy="guidebook-page">
        <header>
          <h1>Guidebook</h1>
        </header>

        <p className={styles.lede}>
          The design system this site is built from: six color tokens, a 4px
          spacing scale, four corner radii, one reading column. Every value
          below is read out of the running CSS rather than written down here,
          so the page is wrong the moment the stylesheet disagrees with it.
        </p>

        <nav aria-label="Guidebook sections">
          <ul className={styles.toc}>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.section} id="theming">
          <h2>Theming</h2>
          <p>
            Every specimen on this page is rendered twice, in a light pane and a
            dark pane, whatever theme the page itself is in. Components never
            ask whether it is dark. They read tokens, and the nearest{" "}
            <code>data-theme</code> ancestor decides what those resolve to.
          </p>
          <ul className={styles.notes}>
            <li>
              Each color is written once, as{" "}
              <code>light-dark(&lt;light&gt;, &lt;dark&gt;)</code>, and{" "}
              <code>color-scheme</code> decides which branch wins.
            </li>
            <li>
              The catch, and the thing worth knowing before you touch{" "}
              <code>global.css</code>: <code>light-dark()</code> inside a
              custom property resolves against the{" "}
              <code>color-scheme</code> of the element the property is{" "}
              <em>declared</em> on, not the one that uses it. A token
              inherited from <code>:root</code> therefore keeps{" "}
              <code>:root</code>&apos;s scheme however its descendants are
              set, so pinning <code>color-scheme</code> alone changes nothing.
            </li>
            <li>
              Which is why the palette block is written for{" "}
              <code>:root, [data-theme]</code>. Repeating it re-declares the
              tokens <em>on</em> the themed element, where they resolve against
              that element&apos;s own scheme. That is what lets a light pane
              and a dark pane sit side by side on one page. A specimen pane
              carries <code>data-theme</code> on a <code>div</code>; the theme
              toggle puts it on <code>&lt;html&gt;</code>.
            </li>
            <li>
              With nothing pinned, <code>:root</code> keeps{" "}
              <code>color-scheme: light dark</code> and the site follows the
              operating system.
            </li>
            <li>
              <code>light-dark()</code> is a color, so it goes anywhere a color
              goes: a gradient stop, a shadow&apos;s color, a{" "}
              <code>border</code> shorthand. What it can&apos;t be is a whole
              non-color value. Measured with <code>CSS.supports()</code> in
              Chrome 146: <code>box-shadow: 0 2px 8px light-dark(…)</code>{" "}
              parses, <code>opacity: light-dark(0.5, 0.3)</code> does not.
            </li>
            <li>
              Three values on the site are therefore not expressible as tokens
              &mdash; two overlay opacities and the parallax layer that swaps
              artwork for a flat fade. Each is written twice instead, once for{" "}
              <code>[data-theme=&quot;dark&quot;]</code> and once inside{" "}
              <code>@media (prefers-color-scheme: dark)</code> guarded by{" "}
              <code>:root:not([data-theme=&quot;light&quot;])</code>, so a pinned theme
              and an unpinned page both land correctly. If you need a fourth,
              copy that pattern rather than inventing one.
            </li>
          </ul>
        </section>

        <section className={styles.section} id="color">
          <h2>Color</h2>
          <p>
            The whole palette. Six tokens, resolved live in each theme &mdash;
            the hex strings below are measured off a probe element, not typed
            in.
          </p>
          <TokenTable tokens={COLOR_TOKENS} />
          <p>
            A naming wart worth knowing before you reach for one:{" "}
            <code>--color-text</code> and <code>--color-bg</code> are named for their
            light-mode values and invert in the dark, so{" "}
            <code>--color-text</code> is a <em>light</em> grey whenever the theme is
            dark. They mean &ldquo;text&rdquo; and &ldquo;background&rdquo;.
            Reading them literally is how you end up with black text on a black
            card.
          </p>
          <p>
            Both greens are darker in the light than the brand mint they came
            from, because mint on white measures 2.2:1 and link text owes
            4.5:1. Hover goes darker still rather than lighter, so a link
            gains contrast under the cursor instead of losing it. The{" "}
            <a href="#contrast">next section</a> has the numbers.
          </p>
        </section>

        <section className={styles.section} id="contrast">
          <h2>Contrast</h2>
          <p>
            Contrast is the one thing about a color pair that can be measured
            instead of argued about, so it is. Each row applies both tokens to
            a probe inside a pinned pane, reads the used colors back and runs
            the WCAG formula over them. <code>scripts/lint-tokens.mjs</code>{" "}
            runs the same formula over{" "}
            <code>global.css</code> at build time.
          </p>
          <ContrastTable pairs={CONTRAST_PAIRS} />
          <p>
            Body text was never the problem &mdash; 12.6:1 light, 14.2:1 dark,
            and every page palette clears 13:1. The links were. The mint green
            measured 2.2:1 on white against AA&apos;s 4.5:1, and the hover
            color was worse than the resting one, so a link got{" "}
            <em>less</em> readable under the cursor. In the dark both cleared
            AA comfortably, which is why it went unnoticed: the pair only
            failed in one direction.
          </p>
          <p>
            The light branch is now a deeper green of the same hue, and hover
            darkens rather than lightens. The mint survives where it was
            always legible: in the dark, and on the three pages that pin a
            near-black background, which keep it explicitly because no single
            green clears AA on both white paper and a gallery wall. The lint
            script checks all three text colors &mdash; body, link, link hover
            &mdash; against every palette, so pinning a dark background
            without a readable green now fails the build.
          </p>
          <p>
            One pair is still under: selected text, at 2.9:1 light. It is
            recorded in the script with the ratio it measures, so it can only
            improve. Separately, <code>.blog-meta</code> in{" "}
            <code>global.css</code> sets a literal <code>#aaa</code> that
            measures 2.3:1 on white; it is outside the token rule, which only
            reads <code>core/</code>.
          </p>
        </section>

        <section className={styles.section} id="page-themes">
          <h2>Page themes</h2>
          <p>
            Several pages drop their own palette over the tokens, keyed off a{" "}
            <code>data-page</code> attribute that <code>Page</code> puts on its
            wrapper. A page theme is a fixed palette rather than a light and a
            dark one: the gallery is dark whatever the system says.
          </p>
          <div className={styles.themeGrid}>
            {PAGE_THEMES.map(([page, name, bg, fg, note]) => (
              <div className={styles.themeCard} key={page}>
                <span
                  className={styles.themeSample}
                  style={{ background: bg, color: fg }}
                >
                  <strong>{name}</strong>
                  {note}
                </span>
                <span className={styles.themeMeta}>
                  data-page=&quot;{page}&quot;
                </span>
              </div>
            ))}
          </div>
          <p>
            Photography, video and films pin <code>--color-accent</code> and{" "}
            <code>--color-accent-hover</code> alongside the text and
            background, because the light branch of the green is a deep one
            meant for white paper and would vanish on a wall. These are the
            only values on the page that are transcribed rather
            than measured. The rules are written as{" "}
            <code>html:has([data-page=&quot;…&quot;])</code>, so they can only
            ever apply to the whole document and cannot be scoped to a sample
            the way a specimen pane is.
          </p>
        </section>

        <section className={styles.section} id="typography">
          <h2>Typography</h2>
          <p>
            One system stack for everything, set on <code>body</code> at
            1.2em/1.6em. Hierarchy comes from size alone; color stays{" "}
            <code>--color-text</code> throughout.
          </p>
          <Specimen wide>
            <div className={styles.typeSample}>
              <span className={styles.typeMeta}>h1 · 2em</span>
              <h1>Guidebook</h1>
            </div>
            <div className={styles.typeSample}>
              <span className={styles.typeMeta}>h2 · 1.5em default</span>
              <h2>A section heading</h2>
            </div>
            <div className={styles.typeSample}>
              <span className={styles.typeMeta}>body · 1.2em / 1.6em</span>
              <p>
                Body copy sits in a 632px column with <code>inline code</code>{" "}
                and <A href="https://mknepprath.com">a link</A> in it.
              </p>
            </div>
            <div className={styles.typeSample}>
              <span className={styles.typeMeta}>blockquote · italic, 300</span>
              <blockquote>
                Pulled quotes get a hairline on the left and lose their weight.
              </blockquote>
            </div>
          </Specimen>
          <TokenTable kind="scale" tokens={TYPE_TOKENS} />
          <p>
            The body scale is relative, so it follows the browser&apos;s font
            size. The chrome sizes are absolute on purpose: nav links and the
            toggle should not grow with the reading text.
          </p>
          <p>
            Four display faces load from Google Fonts in{" "}
            <code>_document.tsx</code> &mdash; Special Elite, Courier Prime,
            Creepster and Caveat. None of them are part of the token layer; they
            belong to individual post cards and to the Halloween pages, and they
            are the reason those cards don&apos;t follow the theme.
          </p>
        </section>

        <section className={styles.section} id="layout">
          <h2>Layout</h2>
          <p>
            Everything reads in one column. <code>.container</code> pads 16px on
            small screens, then switches to <code>--mainPadding</code>, which
            centers the column by splitting whatever space is left over.
          </p>
          <TokenTable kind="value" tokens={LAYOUT_TOKENS} />
        </section>

        <section className={styles.section} id="shape">
          <h2>Shape</h2>
          <p>
            <code>--radius-md</code> on anything that holds content, a 1px{" "}
            <code>--color-border</code> hairline where an edge is needed, and no
            shadows. Thumbnails inside a card drop to a 2px corner.
          </p>
          <TokenTable kind="scale" tokens={RADIUS_TOKENS} />
          <Specimen>
            <div className={styles.shapes}>
              <div className={`${styles.shape} ${styles.shapeRadius}`}>
                8px · cards, images, pre
              </div>
              <div className={`${styles.shape} ${styles.shapeBordered}`}>
                2px · card thumbnails
              </div>
              <div className={`${styles.shape} ${styles.shapeSquare}`}>
                0 · hairline only
              </div>
            </div>
          </Specimen>
        </section>

        <section className={styles.section} id="spacing">
          <h2>Spacing</h2>
          <p>
            A 4px grid. The steps weren&apos;t invented for this page: they are
            the values the stylesheets already clustered on, counted across{" "}
            <code>core/</code>, where 4px and 8px alone accounted for most of
            the padding. The outliers that didn&apos;t fit &mdash; 6px, 20px,
            90px &mdash; live in decorative page styles and were left alone.
          </p>
          <TokenTable kind="scale" tokens={SPACE_TOKENS} />
          {SPACE_TOKENS.map(({ name, usage }) => (
            <div className={styles.ruler} key={name}>
              <span>
                <code>{name}</code> {usage}
              </span>
              <span
                className={styles.rulerBar}
                style={{ width: `var(${name})` }}
              />
            </div>
          ))}
          <p>
            Headings keep their own <code>2.4rem</code> top margin in{" "}
            <code>global.css</code>, which is off the grid and deliberately so:
            it is a typographic measure, not a layout step.
          </p>
        </section>

        <section className={styles.section} id="motion">
          <h2>Motion</h2>
          <p>
            Three durations, and they were counted rather than chosen: every
            transition in <code>core/</code> was already written at 0.15s,
            0.2s or 0.3s. The tokens hold durations only &mdash; easing stays
            with the component, because a 2px lift and a cross-fade don&apos;t
            want the same curve. The table prints what the browser holds,
            which is why the leading zeros are missing: the CSS pipeline drops
            them.
          </p>
          <TokenTable kind="scale" tokens={MOTION_TOKENS} />
          <p>
            Keyframe animations keep their own timings and are deliberately
            not on this scale: a 4s phosphor pulse, a 1.8s cat peek and a 0.6s
            cursor blink are properties of those animations, not steps in an
            interaction vocabulary.
          </p>
          <p>
            There is no shadow scale, and that is a measurement too: outside
            the components that paint their own surfaces there is exactly one{" "}
            <code>box-shadow</code> in <code>core/</code>, the inset hairline
            on the swatches above. A scale with one adopter would be a
            decoration on this page rather than a rule in the CSS.
          </p>
        </section>

        <section className={styles.section} id="coverage">
          <h2>Token coverage</h2>
          <p>
            Three different things, often conflated. A{" "}
            <strong>tokens</strong> component reads the palette and nothing
            else. A <strong>themed</strong> component keeps a palette of its own
            &mdash; newsprint, polaroid, acrylic &mdash; but writes it through{" "}
            <code>light-dark()</code>, so it still turns over with the theme. A{" "}
            <strong>fixed</strong> component is painted onto something that
            isn&apos;t the page, so following the theme would be the bug: the
            hero&apos;s dark text sits on a bright parallax sky, and the
            lightbox&apos;s greys sit on its own opaque scrim. Only the last
            group looks the same in both panes, and it should.
          </p>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Follows theme</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                {COVERAGE.map(([name, verdict, why]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>
                      <span className={COVERAGE_STYLE[verdict]}>
                        {verdict}
                      </span>
                    </td>
                    <td>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} id="enforcement">
          <h2>Enforcement</h2>
          <p>
            A design system that is only a document drifts. Two things keep
            this one honest, and neither is a convention:
          </p>
          <ul className={styles.notes}>
            <li>
              Every value on this page is measured, not transcribed. A swatch
              applies the token to a throwaway probe and reads the used color
              back out, so if a token changes in <code>global.css</code>, the
              page changes with it &mdash; and if one is deleted, the cell goes
              blank rather than lying. The one exception is the page-themes
              grid, which is labelled as copied because{" "}
              <code>html:has([data-page])</code> can only ever match the
              document element and so cannot be sampled.
            </li>
            <li>
              <code>scripts/lint-tokens.mjs</code> fails the build if a
              stylesheet under <code>core/</code> writes a color literal, or
              reads one of the retired token names. Components that genuinely
              need their own colors are listed in the script by name with the
              reason, and the script also fails if one of those exceptions
              stops being needed &mdash; so the list can only shrink. It runs
              in <code>npm run lint</code> and in its own GitHub Actions job,
              because the existing CI only runs Cypress after a deploy and
              would never have caught it.
            </li>
            <li>
              The same script parses the palette out of{" "}
              <code>global.css</code> and measures it. Every
              text-on-background pair it declares has to clear WCAG AA
              &mdash; three text colors (body, link, link hover) across five
              palettes &mdash; and the one pair that doesn&apos;t is listed
              with the ratio it measured,
              so the build fails if one gets worse <em>or</em> if one reaches
              AA and the entry is left behind. The formula lives in{" "}
              <code>lib/contrast.mjs</code> and is the same code this
              page&apos;s contrast table runs in the browser.
            </li>
            <li>
              A <code>transition</code> under <code>core/</code> may not write
              a duration out. There are three, they are named, and a fourth
              one fails the build.
            </li>
          </ul>
        </section>

        <section className={styles.section} id="nav">
          <h2>Nav</h2>
          <p>
            The site header: logo on the left, links and the theme toggle on
            the right. Each link lifts 2px and turns{" "}
            <code>--color-accent</code> on hover.
          </p>
          <Specimen wide>
            <Nav />
          </Specimen>
        </section>

        <section className={styles.section} id="theme-toggle">
          <h2>Theme toggle</h2>
          <p>
            Cycles system → light → dark and stores the choice, writing{" "}
            <code>data-theme</code> on <code>&lt;html&gt;</code>. The glyph
            reports the current state: ◑ system, ☀ light, ☾ dark.
          </p>
          <Specimen center>
            <ThemeToggle />
          </Specimen>
          <p>
            Both copies above are the real component, so clicking one re-themes
            the whole page rather than its own pane &mdash; the panes keep their
            own theme regardless, which is what makes them trustworthy. Each
            instance tracks the cycle in its own state, so on this page, where
            several are mounted at once, the other glyphs go stale until the
            next load.
          </p>
          <p>
            <code>Nav</code> mounts it, so it is on every page the site header
            appears on. The exception is the per-page palettes below:{" "}
            <code>html:has([data-page])</code> is one specificity step above{" "}
            <code>[data-theme]</code>, so on those pages the toggle writes the
            attribute and nothing moves.
          </p>
        </section>

        <section className={styles.section} id="card">
          <h2>Card</h2>
          <p>
            A link with a thumbnail, used for books, films and music. It tilts
            toward the cursor on a desktop and toward gravity on a phone, and
            the thumbnail kicks 5° on hover.
          </p>
          <Specimen>
            <Card
              description="Martha Wells"
              href="#card"
              imgSrc="/assets/splashscreen-icon-384x384.png"
              title="Platform Decay"
            />
          </Specimen>
        </section>

        <section className={styles.section} id="links">
          <h2>Links</h2>
          <p>
            Links inside an <code>article</code> are <code>--color-accent</code>{" "}
            with no underline, going to <code>--color-accent-hover</code> on hover.{" "}
            <code>A</code> is the external flavor and sets{" "}
            <code>rel=&quot;noopener noreferrer&quot;</code> with{" "}
            <code>target=&quot;_blank&quot;</code>; internal links use{" "}
            <code>next/link</code> directly.
          </p>
          <Specimen>
            <p style={{ margin: 0 }}>
              An <A href="https://github.com/mknepprath">external link</A> and
              some words around it.
            </p>
          </Specimen>
        </section>

        <section className={styles.section} id="selection">
          <h2>Selection</h2>
          <p>
            Selected text takes <code>--color-selection</code> behind{" "}
            <code>--color-bg</code>, the one place the purple shows up. Drag across
            the line in each pane.
          </p>
          <Specimen>
            <p className={styles.selectionDemo} style={{ margin: 0 }}>
              Select this sentence to see the highlight.
            </p>
          </Specimen>
        </section>

        <section className={styles.section} id="footer">
          <h2>Footer</h2>
          <p>
            Three columns over a <code>--color-border</code> rule: where to go next,
            where else to find me, and the boring links.
          </p>
          <Specimen wide>
            <Footer />
          </Specimen>
        </section>

        <section className={styles.section} id="gaps">
          <h2>Known gaps</h2>
          <p>
            What this page documents but the system doesn&apos;t do. The list
            started at five, has been rewritten twice, and is down to three.
          </p>
          <ul className={styles.notes}>
            <li>
              <strong>Selected text is 2.9:1 in the light.</strong> The last
              pair under AA, and the smallest: a selection highlight is
              transient and the reader put it there. Fixing it means darkening{" "}
              <code>--color-selection</code> or dropping white out of it, both
              of which change how selection looks everywhere. Pinned against
              regression, not closed.
            </li>
            <li>
              <strong>The four fixed pages.</strong> Photography, the grid
              home, video and films pin <code>--color-text</code> and{" "}
              <code>--color-bg</code> outright, so the toggle can&apos;t move
              them. That is deliberate &mdash; a light gallery wall isn&apos;t
              a thing &mdash; but it is still a hole in the abstraction: the
              honest version would be a second named palette per page rather
              than an override that happens to outrank the theme. Blog used to
              be in this list and no longer is, because it had a real pair of
              values to put in <code>light-dark()</code>.
            </li>
            <li>
              <strong>The scales are defined but not fully adopted.</strong>{" "}
              Spacing, radius, type and motion exist as tokens and the shared
              chrome uses them, but the decorative pages &mdash;{" "}
              <code>index</code>, <code>who-goes-there</code>,{" "}
              <code>chess</code>, some 3,100 lines between them &mdash; still
              set their own numbers, and the lint script only reads{" "}
              <code>core/</code>. Converting page art to a six-step grid would
              flatten it, so this one may be correct as it stands.
            </li>
          </ul>
        </section>
      </article>
    </Page>
  );
}
