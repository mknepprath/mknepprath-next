import React from "react";
import ComputedValue from "./computed-value";

import styles from "./guidebook.module.css";

export default function Swatch({ name }: { name: string }): React.JSX.Element {
  return (
    <span className={styles.swatch}>
      <span
        aria-hidden
        className={styles.chip}
        style={{ background: `var(${name})` }}
      />
      <ComputedValue color name={name} />
    </span>
  );
}
