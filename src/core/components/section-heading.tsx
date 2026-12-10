import type { ReactNode } from "react";
import { cn } from "@/core/lib/cn";

/** Eyebrow + h2 + intro paragraph at the top of a section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  /** Put this id on the h2 and pass it to <Section labelledBy>. */
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={cn("reveal max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-3 text-sm font-semibold tracking-wider text-primary-ink uppercase",
            // modern: tinted pill; minimal: quiet label; classic: accent rule (default).
            "modern:gap-0 modern:rounded-full modern:bg-primary-50 modern:px-3.5 modern:py-1.5 modern:text-xs",
            "minimal:gap-0 minimal:text-xs minimal:font-medium minimal:tracking-[0.18em] minimal:text-ink-muted",
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-accent modern:hidden minimal:hidden" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={cn("text-display-2 text-ink", eyebrow && "mt-4")}>
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-muted">{intro}</p>}
    </div>
  );
}
