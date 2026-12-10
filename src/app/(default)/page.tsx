import { getDefaultLang } from "@/core/lib/load-config";
import { SitePage } from "@/core/page/site-page";

export default function HomePage() {
  return <SitePage lang={getDefaultLang()} />;
}
