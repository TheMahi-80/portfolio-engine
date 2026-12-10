import type { ReactNode } from "react";
import { cn } from "@/core/lib/cn";

/**
 * Every button on a static site is a link (tel:, wa.me, mailto:, #anchor),
 * so this renders an <a> styled as a button.
 */
const VARIANTS = {
  primary: "bg-primary text-on-primary shadow-sm hover:bg-primary-600",
  accent: "bg-accent text-on-accent shadow-sm hover:brightness-95",
  outline: "border border-primary-200 bg-surface text-primary-ink hover:border-primary-300 hover:bg-primary-50",
  ghost: "text-primary-ink hover:bg-primary-50",
  whatsapp: "bg-whatsapp text-white shadow-sm hover:bg-whatsapp-hover",
  /** For dark or brand-colored backgrounds. */
  inverse: "bg-surface text-primary-ink shadow-sm hover:bg-primary-50",
} as const;

const SIZES = {
  sm: "h-9 gap-1.5 px-3.5 text-sm",
  md: "h-11 gap-2 px-5 text-[0.95rem]",
  lg: "h-13 gap-2.5 px-7 text-base",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;

export interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: keyof typeof SIZES;
  /** Icon before the label (decorative; hidden from screen readers). */
  icon?: ReactNode;
  /** Open in a new tab (wa.me, maps). Pass `newTabHint` for screen readers. */
  external?: boolean;
  newTabHint?: string;
  className?: string;
  "aria-label"?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  external,
  newTabHint,
  className,
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-button font-semibold whitespace-nowrap",
        "transition duration-200 active:scale-[0.98]",
        "minimal:font-medium minimal:shadow-none",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
    >
      {icon && (
        <span aria-hidden="true" className="inline-flex [&>svg]:size-[1.15em]">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {external && newTabHint && <span className="sr-only"> {newTabHint}</span>}
    </a>
  );
}
