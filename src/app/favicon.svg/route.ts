// Generated favicon (brand-colored monogram), written to out/favicon.svg at build time.
import { getConfig } from "@/core/lib/load-config";
import { faviconSvg } from "@/core/seo/site-images";

export const dynamic = "force-static";

export function GET() {
  return new Response(faviconSvg(getConfig()), { headers: { "Content-Type": "image/svg+xml" } });
}
