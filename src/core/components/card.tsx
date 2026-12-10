import type { ReactNode } from "react";
import { cn } from "@/core/lib/cn";

/**
 * Surface with the style preset's radius, border and shadow.
 * `padded={false}` for cards with edge-to-edge images (cn() does not merge
 * conflicting classes, so padding is a prop, not an override).
 */
export function Card({
  children,
  className,
  as: Tag = "div",
  padded = true,
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li" | "figure";
  padded?: boolean;
  /** Subtle hover feedback that matches the style preset. */
  hover?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "rounded-card card-border bg-surface shadow-card",
        padded && "p-6 sm:p-7",
        hover &&
          "transition duration-300 hover:shadow-card-hover modern:hover:-translate-y-1 classic:hover:border-primary-200 minimal:hover:border-primary-300",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
