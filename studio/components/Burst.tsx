/** A comic sound effect sticker. Decoration only, so screen readers skip it. */
export function Burst({ text, color = "sun" }: { text: string; color?: "sun" | "pink" | "cyan" | "lime" | "paper" }) {
  return (
    <span aria-hidden="true" className="burst" style={{ "--burst": `var(--${color})` } as React.CSSProperties}>
      {text}
    </span>
  );
}
