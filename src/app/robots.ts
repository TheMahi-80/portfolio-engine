// out/robots.txt. With seo.noindex the pages also carry a "noindex" tag.
import type { MetadataRoute } from "next";
import { getConfig } from "@/core/lib/load-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const { site, seo } = getConfig();
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(!seo.noindex && { sitemap: `${site.url}/sitemap.xml` }),
  };
}
