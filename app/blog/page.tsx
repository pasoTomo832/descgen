import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const articles = [
  {
    slug: "best-ai-product-description-generator-shopify",
    title: "Best AI Product Description Generator for Shopify (2026)",
    excerpt: "Discover the top tools to auto-generate SEO-optimized product descriptions for your Shopify store.",
    date: "2026-01-15",
  },
  {
    slug: "how-to-write-shopify-product-descriptions",
    title: "How to Write Shopify Product Descriptions That Sell",
    excerpt: "Learn the proven formula for writing product descriptions that convert browsers into buyers.",
    date: "2026-01-16",
  },
  {
    slug: "shopify-product-description-template",
    title: "Shopify Product Description Template: AI-Powered",
    excerpt: "Copy-paste these proven templates and generate descriptions in seconds with AI.",
    date: "2026-01-17",
  },
  {
    slug: "auto-generate-shopify-descriptions-images",
    title: "Auto-Generate Shopify Product Descriptions from Product Data",
    excerpt: "Turn your product names and features into compelling descriptions automatically.",
    date: "2026-01-18",
  },
  {
    slug: "seo-optimized-product-descriptions-shopify",
    title: "SEO Optimized Product Descriptions for Shopify Stores",
    excerpt: "Rank higher on Google with product descriptions built for search engines.",
    date: "2026-01-19",
  },
  {
    slug: "shopify-description-generator-free-trial",
    title: "Shopify Description Generator: Free Trial vs Paid Tools",
    excerpt: "Compare free and paid product description generators for Shopify.",
    date: "2026-01-20",
  },
  {
    slug: "bulk-generate-product-descriptions-shopify",
    title: "How to Bulk Generate Product Descriptions for Shopify",
    excerpt: "Save hours by generating descriptions for your entire catalog at once.",
    date: "2026-01-21",
  },
  {
    slug: "ai-product-description-clothing-stores",
    title: "AI Product Description Writer for Clothing Stores",
    excerpt: "Specialized templates for fashion and apparel Shopify stores.",
    date: "2026-01-22",
  },
  {
    slug: "shopify-product-description-examples",
    title: "Shopify Product Description Examples: Before & After AI",
    excerpt: "See real before-and-after examples of AI-generated descriptions.",
    date: "2026-01-23",
  },
  {
    slug: "ecommerce-product-description-best-practices",
    title: "Ecommerce Product Description Best Practices 2026",
    excerpt: "The complete guide to writing product descriptions that drive sales.",
    date: "2026-01-24",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Blog</h1>
        <p className="text-slate-600 mb-8">Tips and guides for Shopify store owners.</p>
        <div className="space-y-4">
          {articles.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-cyan-700">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{article.excerpt}</p>
                  <p className="text-xs text-slate-400 mt-2">{article.date}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
