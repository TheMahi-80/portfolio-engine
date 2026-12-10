import type { ReactNode } from "react";
import { Container } from "@/core/components/container";
import { cn } from "@/core/lib/cn";

/**
 * A page section: anchor id, vertical rhythm from the style preset, and an
 * optional alternate background so neighbouring sections read as separate.
 */
export function Section({
  id,
  labelledBy,
  tone = "default",
  className,
  children,
}: {
  id: string;
  /** id of the section's heading, for screen readers. */
  labelledBy?: string;
  tone?: "default" | "alt";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("section-py", tone === "alt" ? "bg-surface-alt" : "bg-surface", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
