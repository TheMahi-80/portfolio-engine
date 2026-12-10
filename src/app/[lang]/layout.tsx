// Languages served at "/{lang}/" (e.g. "/bn/"). Generated at build time.
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getPathLangs } from "@/core/lib/load-config";
import type { Lang } from "@/core/lib/schema";
import { RootDocument } from "@/core/page/root-document";
import { buildMetadata, buildViewport } from "@/core/seo/metadata";

export function generateViewport(): Viewport {
  return buildViewport();
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPathLangs().map((lang) => ({ lang }));
}

function toLang(value: string): Lang {
  const lang = getPathLangs().find((l) => l === value);
  if (!lang) notFound();
  return lang;
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  return buildMetadata(toLang((await params).lang));
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  return <RootDocument lang={toLang((await params).lang)}>{children}</RootDocument>;
}
