import React from "react";
import classnames from "classnames";

import styles from "./guidebook.module.css";

export type ThemeName = "light" | "dark";

const THEMES: ThemeName[] = ["light", "dark"];

interface Props {
  /** Rendered once per theme. Use the function form when a child needs to know which. */
  children: React.ReactNode | ((theme: ThemeName) => React.ReactNode);
  /** Stack the panes instead of placing them side by side. */
  wide?: boolean;
  /** Center content within each pane. */
  center?: boolean;
}

/**
 * Renders its children in a light pane and a dark pane, whatever theme the
 * page itself is in. Each pane sets `data-theme`, which pins `color-scheme`
 * for its subtree and so re-resolves every `light-dark()` token inside it.
 *
 * A component only responds to this if its colors come from tokens. The ones
 * that hardcode per-theme colors behind a media query look the same in both
 * panes, which is the point: the page shows which is which.
 */
export default function Specimen({
  children,
  wide,
  center,
}: Props): React.JSX.Element {
  return (
    <div className={classnames(styles.specimen, { [styles.wide]: wide })}>
      {THEMES.map((theme) => (
        <div
          className={classnames(styles.pane, { [styles.center]: center })}
          data-pane={theme}
          data-theme={theme}
          key={theme}
        >
          <span className={styles.paneLabel}>{theme}</span>
          {typeof children === "function" ? children(theme) : children}
        </div>
      ))}
    </div>
  );
}
