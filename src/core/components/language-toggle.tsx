import Link from "next/link";
import type { I18n } from "@/core/i18n";
import { cn } from "@/core/lib/cn";

/**
 * EN | বাং switch. Plain links between the static language pages, so it
 * works without JavaScript. Hidden on single-language sites.
 */
export function LanguageToggle({
  i18n,
  tone = "default",
  className,
}: {
  i18n: I18n;
  /** "footer" uses the footer palette (dark or light, per style). */
  tone?: "default" | "footer";
  className?: string;
}) {
  const footer = tone === "footer";
  if (i18n.languages.length < 2) return null;
  return (
    <nav aria-label={i18n.ui("lang.label")} className={className}>
      <ul
        className={cn(
          "flex items-center gap-0.5 rounded-full border p-0.5 text-sm",
          footer ? "border-footer-line bg-footer-chip" : "border-line bg-surface",
        )}
      >
        {i18n.languages.map((l) => {
          const current = l === i18n.lang;
          return (
            <li key={l}>
              <Link
                href={i18n.href(l)}
                prefetch={false}
                hrefLang={l}
                lang={l}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 font-semibold transition-colors",
                  // Other languages' labels use the phone's own font, so e.g. an English
                  // page doesn't download a Bangla web font just to draw "বাং".
                  !current && "[font-family:system-ui,sans-serif]",
                  current
                    ? "bg-primary text-on-primary"
                    : footer
                      ? "text-footer-text hover:bg-footer-line hover:text-footer-ink"
                      : "text-ink-muted hover:bg-surface-alt hover:text-ink",
                )}
              >
                <span aria-hidden="true">{i18n.ui(`lang.${l}Short`)}</span>
                <span className="sr-only">{i18n.ui(`lang.${l}`)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
