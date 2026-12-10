import { getPathLangs } from "@/core/lib/load-config";
import { SitePage } from "@/core/page/site-page";

export default async function LangHomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const match = getPathLangs().find((l) => l === lang);
  return match ? <SitePage lang={match} /> : null;
}
