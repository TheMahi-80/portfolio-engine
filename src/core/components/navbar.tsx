import { Phone } from "lucide-react";
import { ButtonLink } from "@/core/components/button";
import { Container } from "@/core/components/container";
import { LanguageToggle } from "@/core/components/language-toggle";
import { MobileMenu } from "@/core/components/mobile-menu";
import { formatPhone, primaryPhone, telHref } from "@/core/lib/contact";
import { getBookAction, getNavItems } from "@/core/lib/nav";
import type { SectionProps } from "@/core/lib/section-registry";

/** Sticky top bar: name or logo, section links, language switch, "Book serial". */
export function Navbar({ config, i18n, visibleSections }: SectionProps) {
  const items = getNavItems(config, visibleSections, i18n);
  const book = getBookAction(config, visibleSections, i18n);
  const phone = primaryPhone(config);
  const name = i18n.t(config.doctor.name);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/90 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80">
      <Container className="flex h-16 items-center gap-3 lg:h-18">
        <a href={i18n.href(i18n.lang)} className="mr-auto flex min-w-0 items-center rounded-button">
          {config.site.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
            <img src={config.site.logo} alt={name} className="h-9 w-auto max-w-44 object-contain" />
          ) : (
            <span className="min-w-0">
              <span className="block truncate font-heading text-lg leading-tight font-semibold text-ink">{name}</span>
              <span className="block truncate text-xs text-ink-muted">{i18n.t(config.doctor.title)}</span>
            </span>
          )}
        </a>

        {items.length > 0 && (
          <nav aria-label={i18n.ui("nav.menu")} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-button px-3 py-2 text-[0.95rem] font-medium text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <LanguageToggle i18n={i18n} />

        {book && (
          // Wrapper controls visibility: ButtonLink's own display class would win over "hidden".
          <div className="hidden sm:block">
            <ButtonLink href={book.href} external={book.external} newTabHint={i18n.ui("common.opensInNewTab")}>
              {book.label}
            </ButtonLink>
          </div>
        )}

        <MobileMenu openLabel={i18n.ui("nav.openMenu")} closeLabel={i18n.ui("nav.closeMenu")}>
          <Container className="py-4">
            {items.length > 0 && (
              <nav aria-label={i18n.ui("nav.menu")}>
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="block py-3.5 text-lg font-medium text-ink">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="mt-4 grid gap-3 pb-2">
              {book && (
                <ButtonLink href={book.href} external={book.external} size="lg" className="w-full">
                  {book.label}
                </ButtonLink>
              )}
              {phone && (
                <ButtonLink href={telHref(phone)} variant="outline" size="lg" icon={<Phone />} className="w-full">
                  {i18n.digits(formatPhone(phone))}
                </ButtonLink>
              )}
            </div>
          </Container>
        </MobileMenu>
      </Container>
    </header>
  );
}
