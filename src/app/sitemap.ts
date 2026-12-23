import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/* Asked for by the static export (see next.config.ts). It was static already. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
