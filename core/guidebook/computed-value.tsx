import React from "react";

/** `rgb(1, 2, 3)` / `rgba(1, 2, 3, 0.5)` → `#010203` / `#01020380`. */
function toHex(rgb: string): string {
  const parts = rgb.match(/[\d.]+/g)?.map(Number);
  if (!parts || parts.length < 3) return rgb;
  const [r, g, b, a = 1] = parts;
  return `#${[r, g, b, ...(a < 1 ? [Math.round(a * 255)] : [])]
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("")}`;
}

interface Props {
  name: string;
  /** Read the token as a used color rather than as a raw string. */
  color?: boolean;
}

/**
 * Prints what a custom property resolves to at this point in the tree, so the
 * page reports what the CSS does rather than a transcription of it.
 *
 * Color tokens hold an unresolved `light-dark()` pair, which is what
 * `getPropertyValue` would hand back. For those the token is applied to a
 * throwaway probe and the used color is read off it instead, which resolves
 * against the enclosing `color-scheme` the way any real usage would.
 */
export default function ComputedValue({ name, color }: Props): React.JSX.Element {
  const ref = React.useRef<HTMLElement>(null);
  const [value, setValue] = React.useState("");

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!color) {
      setValue(getComputedStyle(el).getPropertyValue(name).trim());
      return;
    }

    const probe = document.createElement("span");
    probe.style.color = `var(${name})`;
    el.appendChild(probe);
    setValue(toHex(getComputedStyle(probe).color));
    probe.remove();
  }, [name, color]);

  return <code ref={ref}>{value || "…"}</code>;
}
