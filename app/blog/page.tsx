import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SOCIAL_IMAGE } from "@/lib/site-metadata";
import { articles } from "./data";

const title = "Shopify Product Description Blog";
const description = "Tips, templates, and examples for writing Shopify product descriptions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", title, description, url: "/blog", siteName: "descgen", images: [SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [SOCIAL_IMAGE] },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Blog</h1>
        <p className="text-slate-600 mb-8">Tips and guides for Shopify store owners.</p>
        <div className="space-y-4">
          {Object.entries(articles).map(([slug, article]) => (
            <Link key={slug} href={`/blog/${slug}`}>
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
