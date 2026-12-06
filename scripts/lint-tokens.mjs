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
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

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

if (problems.length) {
  console.error(`\n${problems.length} token problem(s):\n`);
  for (const p of problems) console.error(`  ${p}\n`);
  process.exit(1);
}

console.log(
  `tokens ok — ${Object.keys(PAINTS_ITS_OWN_SURFACE).length} documented exceptions`,
);
