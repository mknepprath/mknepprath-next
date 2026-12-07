#!/usr/bin/env node
/**
 * Keeps the shared components reading tokens instead of hardcoding colors.
 *
 * The rule is narrow on purpose. A color literal is not automatically wrong:
 * a component painted onto fixed artwork, a scrim or a brand mark is coloured
 * relative to that thing, not to the page, and must not follow the theme. What
 * is wrong is a component that sits on the page background inventing its own
 * value, because that is the one that breaks when the theme changes.
 *
 * So every stylesheet under core/ is checked, and the exceptions are listed
 * here one by one with the reason. A new component is enforced by default.
 *
 * It also measures the palette. Every text-on-background pair global.css
 * declares has to clear WCAG AA, and the pairs that don't are listed with the
 * ratio they measured when they were written, so they can only improve.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { contrastRatio } from "../lib/contrast.mjs";

const ROOT = new URL("..", import.meta.url).pathname;

// Each entry says why the literals in that file are the right call. Deleting an
// entry should make the file pass; if it doesn't, the file has real debt.
const PAINTS_ITS_OWN_SURFACE = {
  "core/post/post.module.css":
    "every card is a physical object — newsprint, polaroid, sticky note — with its own palette",
  "core/blog-page.module.css": "the editorial newsprint palette",
  "core/hero.module.css": "sits on the fixed parallax sky, which is not themed",
  "core/lightbox.module.css": "sits on its own opaque scrim",
  "core/shot.module.css": "holographic foil gradients",
  "core/strava-map.module.css": "the route stroke is a fixed brand green",
  "core/photo-stack.module.css": "a drop shadow, not a surface color",
};

// Renamed in favour of the semantic names; flagged so they can't creep back.
const RETIRED_TOKENS = [
  "--black",
  "--white",
  "--grey",
  "--primaryColor",
  "--hoverColor",
  "--selectedColor",
];

const COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/;

// Only transitions. Keyframe animations keep their own durations: a 4s
// phosphor pulse and a 1.8s cat peek aren't steps on an interaction scale.
const RAW_DURATION = /\b\d*\.?\d+m?s\b/;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else if (name.endsWith(".css")) out.push(path);
  }
  return out;
}

const problems = [];

for (const path of walk(join(ROOT, "core"))) {
  const rel = relative(ROOT, path);
  const exempt = rel in PAINTS_ITS_OWN_SURFACE;
  readFileSync(path, "utf8")
    .split("\n")
    .forEach((line, i) => {
      const where = `${rel}:${i + 1}`;
      const code = line.replace(/\/\*.*?\*\//g, "");
      if (!exempt && COLOR.test(code)) {
        problems.push(
          `${where}  color literal in a shared component — read a token from css/global.css instead\n    ${line.trim()}`,
        );
      }
      if (code.includes("transition:") && RAW_DURATION.test(code)) {
        problems.push(
          `${where}  duration written out in a transition — use --motion-fast, --motion-base or --motion-slow\n    ${line.trim()}`,
        );
      }
      for (const token of RETIRED_TOKENS) {
        if (new RegExp(`${token}(?![\\w-])`).test(code)) {
          problems.push(
            `${where}  ${token} was renamed; use the semantic token instead\n    ${line.trim()}`,
          );
        }
      }
    });
}

const unused = Object.keys(PAINTS_ITS_OWN_SURFACE).filter((rel) => {
  try {
    return !COLOR.test(readFileSync(join(ROOT, rel), "utf8"));
  } catch {
    return true; // the file is gone
  }
});

if (unused.length) {
  problems.push(
    `scripts/lint-tokens.mjs  these files no longer need an exception, so remove them from PAINTS_ITS_OWN_SURFACE: ${unused.join(", ")}`,
  );
}

/* ───────────────────────── contrast ───────────────────────── */

const AA = 4.5; // WCAG AA, body text.

// Not AA today. Each records what it measured when it was written: a pair that
// gets worse fails, and one that reaches AA has to come off the list.
const CONTRAST_DEBT = [
  {
    what: "selected text, light",
    fg: "--color-bg",
    bg: "--color-selection",
    theme: "light",
    ratio: 2.92,
  },
];

const globalCss = readFileSync(join(ROOT, "css/global.css"), "utf8");

/** Top-level rules, descending into @media so its rules are read too. */
function* rules(css) {
  let start = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === "}") start = i + 1;
    if (css[i] !== "{") continue;

    let depth = 0;
    let j = i;
    for (; j < css.length; j++) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}" && --depth === 0) break;
    }
    // Comments sit between rules, so they land in front of the selector.
    const selector = css
      .slice(start, i)
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .trim();
    const body = css.slice(i + 1, j);
    if (selector.startsWith("@")) yield* rules(body);
    else yield { selector, body };
    i = j;
    start = j + 1;
  }
}

function declarations(body) {
  const out = {};
  // Comments first: prose runs past the semicolon a declaration ends at, so a
  // match that starts inside one swallows the declaration after it.
  const code = body.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, prop, value] of code.matchAll(/(--[\w-]+|[a-z-]+)\s*:\s*([^;]+);/g)) {
    out[prop] = value.replace("!important", "").trim();
  }
  return out;
}

/** `light-dark(a, b)` → both branches; anything else → the same value twice. */
function branches(value) {
  const pair = /^light-dark\(\s*(.+?)\s*,\s*(.+?)\s*\)$/.exec(value);
  return pair ? { light: pair[1], dark: pair[2] } : { light: value, dark: value };
}

const palettes = [];
let blogBackground;

for (const { selector, body } of rules(globalCss)) {
  const decls = declarations(body);
  if (decls["--color-text"] && decls["--color-bg"]) {
    palettes.push({
      where: selector.split("\n")[0].replace(/,$/, ""),
      bg: branches(decls["--color-bg"]),
      decls,
    });
  }
  // The newsprint pages set a background without re-declaring --color-bg, so
  // their text pair is the default text on that background.
  if (selector.startsWith('html:has([data-page="blog"])') && decls["background-color"]) {
    blogBackground = branches(decls["background-color"]);
  }
}

const base = palettes[0];
if (!base) {
  problems.push("css/global.css  no block declares both --color-text and --color-bg");
} else if (blogBackground) {
  palettes.push({
    where: '[data-page="blog"]',
    bg: blogBackground,
    decls: {},
  });
}

// The default palette, which is the first block to declare the pair. Reading
// the whole file instead would pick up a later per-page override.
const tokens = base?.decls ?? {};

// Body text and both link colors: all three are text on the page background,
// so all three owe AA. A page theme that doesn't name one inherits it, which
// is how pinning a dark background without a readable green gets caught.
const TEXT_TOKENS = ["--color-text", "--color-accent", "--color-accent-hover"];

for (const { where, bg, decls } of palettes) {
  for (const token of TEXT_TOKENS) {
    const fg = branches(decls[token] ?? base.decls[token] ?? "");
    // A pinned value is the same in both themes; measuring it twice would
    // just print the same number.
    const themes =
      fg.light === fg.dark && bg.light === bg.dark ? ["light"] : ["light", "dark"];
    for (const theme of themes) {
      const ratio = contrastRatio(fg[theme], bg[theme]);
      if (ratio === null) {
        problems.push(
          `css/global.css  can't measure ${token} for ${where} (${theme}): ${fg[theme]} on ${bg[theme]}`,
        );
      } else if (ratio < AA) {
        problems.push(
          `css/global.css  ${token} on ${where} (${theme}) is ${ratio.toFixed(2)}:1, under WCAG AA's ${AA}:1\n    ${fg[theme]} on ${bg[theme]}`,
        );
      }
    }
  }
}

for (const { what, fg, bg, theme, ratio: recorded } of CONTRAST_DEBT) {
  const pair = [fg, bg].map((name) => branches(tokens[name] ?? "")[theme]);
  const ratio = contrastRatio(pair[0], pair[1]);
  if (ratio === null) {
    problems.push(`scripts/lint-tokens.mjs  can't measure ${what}; is ${fg} still a color token?`);
  } else if (ratio < recorded - 0.01) {
    problems.push(
      `css/global.css  ${what} fell from ${recorded}:1 to ${ratio.toFixed(2)}:1`,
    );
  } else if (ratio >= AA) {
    problems.push(
      `scripts/lint-tokens.mjs  ${what} now measures ${ratio.toFixed(2)}:1 and clears AA, so remove it from CONTRAST_DEBT`,
    );
  }
}

if (problems.length) {
  console.error(`\n${problems.length} token problem(s):\n`);
  for (const p of problems) console.error(`  ${p}\n`);
  process.exit(1);
}

console.log(
  `tokens ok — ${Object.keys(PAINTS_ITS_OWN_SURFACE).length} documented exceptions, ` +
    `${palettes.length} palettes clear AA on ${TEXT_TOKENS.length} text colors, ` +
    `${CONTRAST_DEBT.length} pair under it and holding`,
);
