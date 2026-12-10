import styles from "./blog-page.module.css";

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

export const ProvenanceKey = ({ source }: Readonly<KeyProps>): React.ReactElement => (
  <aside className={styles.provenanceKey}>
    <p>
      Adapted from {source}. Text fades with distance from the source: darkest is my words as{" "}
      written, <Edited>lighter is my words reworked</Edited>, and{" "}
      <Added>lightest was added in editing</Added>.
    </p>
  </aside>
);
