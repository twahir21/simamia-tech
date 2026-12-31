import type { MetadataRoute } from "next";
import { SITE_URL } from "@/const/company";
import { FOUNDER } from "@/const/founder";
import { PRODUCTS, productPath } from "@/const/products";
import { SERVICES, servicePath } from "@/const/services";

/** Add every new public page here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...SERVICES.map((s) => ({ url: `${SITE_URL}${servicePath(s)}` })),
    { url: `${SITE_URL}/founder`, images: [`${SITE_URL}${FOUNDER.photo}`] },
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}${productPath(p)}` })),
  ];
}
