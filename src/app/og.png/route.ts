// Generated link-preview card (Facebook/WhatsApp), written to out/og.png at build time.
import { getConfig } from "@/core/lib/load-config";
import { ogImage } from "@/core/seo/site-images";

export const dynamic = "force-static";

export function GET() {
  return ogImage(getConfig());
}
