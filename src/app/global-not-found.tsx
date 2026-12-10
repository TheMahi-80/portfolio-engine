// 404 page for every unknown URL (exported as out/404.html).
import type { Metadata } from "next";
import Link from "next/link";
import { createI18n } from "@/core/i18n";
import { getConfig, getDefaultLang } from "@/core/lib/load-config";
import { RootDocument } from "@/core/page/root-document";
import { GENERATED } from "@/core/seo/metadata";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
  icons: { icon: [{ url: GENERATED.favicon, type: "image/svg+xml" }] },
};

export default function GlobalNotFound() {
  const lang = getDefaultLang();
  const config = getConfig();
  const i18n = createI18n(config, lang);
  return (
    <RootDocument lang={lang}>
      <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-5 text-center">
        <p className="font-mono text-sm text-primary-ink">404</p>
        <h1 className="mt-3 text-3xl text-ink">{i18n.ui("notFound.title")}</h1>
        <p className="mt-3 text-ink-muted">{i18n.t(config.doctor.name)}</p>
        <Link
          href="/"
          className="mt-8 rounded-button bg-primary px-6 py-3 font-semibold text-on-primary transition hover:bg-primary-600"
        >
          {i18n.ui("notFound.back")}
        </Link>
      </main>
    </RootDocument>
  );
}
