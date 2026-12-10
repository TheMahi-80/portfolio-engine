// Generated home-screen icon for iPhones, written to out/apple-touch-icon.png at build time.
import { getConfig } from "@/core/lib/load-config";
import { appleIcon } from "@/core/seo/site-images";

export const dynamic = "force-static";

export function GET() {
  return appleIcon(getConfig());
}
