import React from "react";

import A from "@core/a";
import Card from "@core/card";
import Footer from "@core/footer";
import Nav from "@core/nav";
import Page from "@core/page";
import ThemeToggle from "@core/theme-toggle";

import Specimen from "@core/guidebook/specimen";
import TokenTable, { type Token } from "@core/guidebook/token-table";

import styles from "@core/guidebook/guidebook.module.css";

const COLOR_TOKENS: Token[] = [
  { name: "--black", usage: "Body text, headings, nav and footer links" },
  { name: "--white", usage: "Page and card background" },
  { name: "--grey", usage: "Hairlines, image and video borders" },
  { name: "--primaryColor", usage: "Links, hovered card titles, progress bar" },
  { name: "--hoverColor", usage: "Link hover" },
  { name: "--selectedColor", usage: "Text selection background" },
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
  ["blog", "Newsprint", "#f4f1eb", "#333333", "Dark mode swaps to #2a2820"],
] as const;

/** Which components take their colors from tokens, and so follow the theme. */
const COVERAGE = [
  ["Card", "yes", "4 tokens, no literals"],
  ["Footer", "yes", "5 tokens, no literals"],
  ["Nav", "yes", "3 tokens, no literals"],
  ["Now playing", "yes", "3 tokens, no literals"],
  ["Theme toggle", "yes", "2 tokens, no literals"],
  ["Reading progress", "yes", "1 token, no literals"],
  ["Shot", "partial", "4 tokens alongside 16 literal colors"],
  ["Lightbox", "no", "9 literal colors"],
  ["Hero", "no", "2 literal colors"],
  ["Blog page", "no", "24 literals behind a media query"],
  ["Post cards", "no", "Per-theme literals across ~1,600 lines"],
] as const;

const COVERAGE_STYLE = {
  yes: styles.yes,
  no: styles.no,
  partial: styles.partial,
} as const;

const SECTIONS = [
  ["theming", "Theming"],
  ["color", "Color"],
  ["page-themes", "Page themes"],
  ["typography", "Typography"],
  ["layout", "Layout"],
  ["shape", "Shape"],
  ["spacing", "Spacing"],
  ["coverage", "Token coverage"],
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
          The design system this site is built from. Six color tokens, one
          reading column, and an 8px corner. Every value below is read out of
          the running CSS rather than written down here, so the page is wrong
          the moment the stylesheet disagrees with it.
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
              Non-color values can&apos;t use <code>light-dark()</code>. The one
              that needs a theme is the bottom parallax layer, which trades its
              artwork for a flat fade and so is written out per theme.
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
            <code>--black</code> and <code>--white</code> are named for their
            light-mode values and invert in the dark, so{" "}
            <code>--black</code> is a <em>light</em> grey whenever the theme is
            dark. They mean &ldquo;text&rdquo; and &ldquo;background&rdquo;.
            Reading them literally is how you end up with black text on a black
            card.
          </p>
          <p>
            <code>--hoverColor</code> is the one token that does not change
            between themes.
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
            These are the only values on the page that are transcribed rather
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
            <code>--black</code> throughout.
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
            An 8px corner on anything that holds content, a 1px{" "}
            <code>--grey</code> hairline where an edge is needed, and no
            shadows. Thumbnails inside a card drop to a 2px corner.
          </p>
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
            There is no spacing scale. Components set margins and padding in
            literal pixels, and the values that recur are the ones below &mdash;
            a convention rather than a system. Worth knowing before you add a
            seventh number.
          </p>
          {[
            ["4px", "Card title to description"],
            ["8px", "Nav link padding, token gaps"],
            ["16px", "Card padding, container gutter"],
            ["2.4rem", "Space above every heading"],
          ].map(([size, where]) => (
            <div className={styles.ruler} key={size}>
              <span>
                <code>{size}</code> {where}
              </span>
              <span className={styles.rulerBar} style={{ width: size }} />
            </div>
          ))}
        </section>

        <section className={styles.section} id="coverage">
          <h2>Token coverage</h2>
          <p>
            Theming only reaches a component if its colors come from tokens. The
            specimens below are honest about this: a component in the{" "}
            <strong>no</strong> row looks identical in both panes, because it
            hardcodes its own colors and answers to the system preference rather
            than to the pane around it.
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

        <section className={styles.section} id="nav">
          <h2>Nav</h2>
          <p>
            The site header: logo on the left, links and the theme toggle on
            the right. Each link lifts 2px and turns{" "}
            <code>--primaryColor</code> on hover.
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
            Links inside an <code>article</code> are <code>--primaryColor</code>{" "}
            with no underline, going to <code>--hoverColor</code> on hover.{" "}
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
            Selected text takes <code>--selectedColor</code> behind{" "}
            <code>--white</code>, the one place the purple shows up. Drag across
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
            Three columns over a <code>--grey</code> rule: where to go next,
            where else to find me, and the boring links.
          </p>
          <Specimen wide>
            <Footer />
          </Specimen>
        </section>

        <section className={styles.section} id="gaps">
          <h2>Known gaps</h2>
          <p>Things this page documents but the system doesn&apos;t do yet.</p>
          <ul className={styles.notes}>
            <li>
              The token names describe light mode (<code>--black</code>,{" "}
              <code>--white</code>) rather than the job they do, so they read
              backwards in the dark. Semantic names would be{" "}
              <code>--color-text</code> and <code>--color-bg</code>.
            </li>
            <li>
              Post cards, the lightbox, the hero and the blog pages hold their
              own per-theme colors behind{" "}
              <code>prefers-color-scheme</code> rather than reading tokens. They
              answer to the system preference, which means the theme toggle does
              not reach them.
            </li>
            <li>
              The per-page palettes outrank <code>[data-theme]</code> on
              specificity, so the toggle is inert on the photography, films,
              video, grid and blog pages. Moving those palettes behind the same
              token block would fix it.
            </li>
            <li>
              Nothing stops a new component from hardcoding a color. A lint rule
              banning literal colors outside <code>css/global.css</code> would.
            </li>
            <li>
              There is no spacing, radius or type scale to point a new component
              at.
            </li>
          </ul>
        </section>
      </article>
    </Page>
  );
}
