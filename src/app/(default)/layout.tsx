// Default language, served at "/". Thin route: all logic lives in src/core.
import type { Metadata, Viewport } from "next";
import { getDefaultLang } from "@/core/lib/load-config";
import { RootDocument } from "@/core/page/root-document";
import { buildMetadata, buildViewport } from "@/core/seo/metadata";

export function generateViewport(): Viewport {
  return buildViewport();
}

export function generateMetadata(): Metadata {
  return buildMetadata(getDefaultLang());
}

export default function DefaultLangLayout({ children }: LayoutProps<"/">) {
  return <RootDocument lang={getDefaultLang()}>{children}</RootDocument>;
}
