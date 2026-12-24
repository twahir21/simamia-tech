import type { MetadataRoute } from "next";
import { SITE_URL } from "@/const/company";
import { FOUNDER } from "@/const/founder";

/** Add every new public page here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/founder`, images: [`${SITE_URL}${FOUNDER.photo}`] },
    { url: `${SITE_URL}/simamia-app` },
  ];
}
