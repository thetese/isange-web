import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/catalog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_CONFIG.url}/quote`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${SITE_CONFIG.url}/product/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: product.featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...productRoutes];
}
