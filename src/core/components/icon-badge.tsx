import type { ReactNode } from "react";
import { cn } from "@/core/lib/cn";

const SIZES = {
  sm: "size-10 [&>svg]:size-5",
  md: "size-12 [&>svg]:size-6",
  lg: "size-16 [&>svg]:size-7",
} as const;

/** Tinted square (or circle) holding a decorative icon. */
export function IconBadge({
  children,
  shape = "square",
  size = "md",
  className,
}: {
  children: ReactNode;
  shape?: "square" | "circle";
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-primary-50 text-primary-ink",
        SIZES[size],
        shape === "circle" ? "rounded-full" : "rounded-button",
        className,
      )}
    >
      {children}
    </span>
  );
}
