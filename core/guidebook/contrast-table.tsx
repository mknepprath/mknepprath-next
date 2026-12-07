import React from "react";

import { contrastRatio } from "@lib/contrast.mjs";

import styles from "./guidebook.module.css";

export interface Pair {
  /** The token used as text color. */
  fg: string;
  /** The token behind it. */
  bg: string;
  what: string;
}

/** WCAG AA, body text. */
const AA = 4.5;

/**
 * Measures the palette against itself.
 *
 * Contrast is the one property of a color pair that can be checked rather
 * than argued about, so it is read off probes here the same way the swatches
 * are: apply both tokens to a throwaway element inside a pinned pane, read
 * the used colors back, and run the WCAG formula over them. The same formula
 * runs in scripts/lint-tokens.mjs, which fails the build if a pair gets
 * worse, so these numbers are a reading rather than a promise.
 */
export default function ContrastTable({
  pairs,
}: {
  pairs: Pair[];
}): React.JSX.Element {
  const lightHost = React.useRef<HTMLSpanElement>(null);
  const darkHost = React.useRef<HTMLSpanElement>(null);
  const [ratios, setRatios] = React.useState<
    { light: number | null; dark: number | null }[] | null
  >(null);

  React.useEffect(() => {
    const hosts = { light: lightHost.current, dark: darkHost.current };
    if (!hosts.light || !hosts.dark) return;

    const measure = (host: HTMLSpanElement, { fg, bg }: Pair) => {
      const probe = document.createElement("span");
      probe.style.color = `var(${fg})`;
      probe.style.backgroundColor = `var(${bg})`;
      host.appendChild(probe);
      const style = getComputedStyle(probe);
      const ratio = contrastRatio(style.color, style.backgroundColor);
      probe.remove();
      return ratio;
    };

    // A frame late on purpose: this is a read from the rendered document, not
    // an input to the render, and the hosts have to be painted to resolve a
    // used color off them.
    const frame = requestAnimationFrame(() => {
      setRatios(
        pairs.map((pair) => ({
          light: measure(hosts.light as HTMLSpanElement, pair),
          dark: measure(hosts.dark as HTMLSpanElement, pair),
        })),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [pairs]);

  return (
    <>
      {/* The probes have to live inside an element that re-declares the
          tokens, because that is what gives light-dark() a scheme to pick
          from. Out of flow and out of the reading order. */}
      <span
        aria-hidden
        className={styles.probeHost}
        data-theme="light"
        ref={lightHost}
      />
      <span
        aria-hidden
        className={styles.probeHost}
        data-theme="dark"
        ref={darkHost}
      />

      <div className={styles.tableWrapper}>
        <table className={styles.table} data-cy="contrast-table">
          <thead>
            <tr>
              <th>Pair</th>
              <th>Light</th>
              <th>Dark</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map(({ what, fg, bg }, row) => (
              <tr key={`${fg} on ${bg}`}>
                <td>
                  {what}
                  <br />
                  <code>{fg}</code> on <code>{bg}</code>
                </td>
                {(["light", "dark"] as const).map((theme) => {
                  const ratio = ratios?.[row][theme] ?? null;
                  return (
                    <td key={theme}>
                      {ratio === null ? (
                        "…"
                      ) : (
                        <span
                          className={ratio >= AA ? styles.yes : styles.under}
                        >
                          {ratio.toFixed(2)}:1 {ratio >= AA ? "AA" : "under AA"}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
