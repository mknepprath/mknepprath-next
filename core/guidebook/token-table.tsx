import React from "react";
import ComputedValue from "./computed-value";
import Swatch from "./swatch";

import styles from "./guidebook.module.css";

export interface Token {
  name: string;
  usage: string;
}

interface Props {
  tokens: Token[];
  /**
   * color: a swatch per theme. value: the resolved value per theme.
   * scale: one value, for tokens that are the same in both themes.
   */
  kind?: "color" | "value" | "scale";
}

export default function TokenTable({
  tokens,
  kind = "color",
}: Props): React.JSX.Element {
  // Spacing, radius and type don't change with the theme, so splitting them
  // into light and dark columns would print the same number twice.
  if (kind === "scale") {
    return (
      <div className={styles.tableWrapper}>
        <table className={styles.table} data-cy="scale-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Used for</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map(({ name, usage }) => (
              <tr key={name}>
                <td>
                  <code>{name}</code>
                </td>
                <td>
                  <ComputedValue name={name} />
                </td>
                <td>{usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Token</th>
            <th>Light</th>
            <th>Dark</th>
            <th>Used for</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map(({ name, usage }) => (
            <tr key={name}>
              <td>
                <code>{name}</code>
              </td>
              {(["light", "dark"] as const).map((theme) => (
                <td key={theme}>
                  {/* The theme is scoped to the contents rather than the cell:
                      on the <td> it would also re-resolve --color-border and draw the
                      row's rule in the other theme's color. */}
                  <span className={styles.cell} data-theme={theme}>
                    {kind === "color" ? (
                      <Swatch name={name} />
                    ) : (
                      <ComputedValue name={name} />
                    )}
                  </span>
                </td>
              ))}
              <td>{usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
