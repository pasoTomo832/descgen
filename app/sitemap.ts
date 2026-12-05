import { MetadataRoute } from "next";
import { LEGAL_LAST_UPDATED, SITE_URL } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const slugs = [
    "best-ai-product-description-generator-shopify",
    "how-to-write-shopify-product-descriptions",
    "shopify-product-description-template",
    "auto-generate-shopify-descriptions-images",
    "seo-optimized-product-descriptions-shopify",
    "shopify-description-generator-free-trial",
    "bulk-generate-product-descriptions-shopify",
    "ai-product-description-clothing-stores",
    "shopify-product-description-examples",
    "ecommerce-product-description-best-practices",
  ];

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: LEGAL_LAST_UPDATED },
    { url: `${baseUrl}/terms`, lastModified: LEGAL_LAST_UPDATED },
    { url: `${baseUrl}/legal`, lastModified: LEGAL_LAST_UPDATED },
    ...slugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
