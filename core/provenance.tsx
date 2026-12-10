import { useEffect, useState } from "react";

import styles from "./blog-page.module.css";

// Shading is a private review aid, off for readers. Visiting any post with
// ?provenance=on turns it on in this browser; ?provenance=off turns it off.
const STORAGE_KEY = "provenance";

function readFlag(): boolean {
  try {
    const param = new URLSearchParams(window.location.search).get(STORAGE_KEY);
    if (param === "on") localStorage.setItem(STORAGE_KEY, "on");
    if (param === "off") localStorage.removeItem(STORAGE_KEY);
    return localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

interface SpanProps {
  children: React.ReactNode;
}

// Words of mine reworked during editing.
export const Edited = ({ children }: Readonly<SpanProps>): React.ReactElement => (
  <span data-src="edited">{children}</span>
);

// Connective text that I didn't write.
export const Added = ({ children }: Readonly<SpanProps>): React.ReactElement => (
  <span data-src="added">{children}</span>
);

interface KeyProps {
  source: React.ReactNode;
}

export const ProvenanceKey = ({ source }: Readonly<KeyProps>): React.ReactElement => {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const enabled = readFlag();
    const root = document.documentElement;
    if (enabled) root.dataset.provenance = "on";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setOn(enabled);
    return () => {
      delete root.dataset.provenance;
    };
  }, []);

  return (
    <aside className={styles.provenanceKey}>
      <p>
        Adapted from {source}.
        {on && (
          <>
            {" "}
            Darkest is my words as written,{" "}
            <Edited>lighter is my words reworked</Edited>, and{" "}
            <Added>lightest was added in editing</Added>.
          </>
        )}
      </p>
    </aside>
  );
};
