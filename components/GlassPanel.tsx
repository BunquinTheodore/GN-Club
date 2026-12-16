import { type ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
};

/** Flat card surface: solid fill and a hairline border (styles in `.glass-panel`). */
export function GlassPanel({ children, className = "", as: Tag = "div" }: GlassPanelProps) {
  return <Tag className={`glass-panel relative overflow-hidden rounded-2xl ${className}`}>{children}</Tag>;
}
