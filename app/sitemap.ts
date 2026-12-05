import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://descgen-neon.vercel.app";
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
    ...slugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
