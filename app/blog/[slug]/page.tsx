import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SOCIAL_IMAGE } from "@/lib/site-metadata";
import { articles } from "../data";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(articles, slug)) return { title: "Article Not Found" };

  const article = articles[slug];
  const url = `/blog/${slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      siteName: "descgen",
      images: [SOCIAL_IMAGE],
      type: "article",
      publishedTime: article.date,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [SOCIAL_IMAGE],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  if (!Object.hasOwn(articles, slug)) return notFound();
  const article = articles[slug];

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <article className="max-w-2xl mx-auto bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-2">{article.title}</h1>
        <p className="text-sm text-slate-400 mb-6">{article.date}</p>
        <div className="prose prose-slate max-w-none">
          {article.content.map((paragraph, i) => {
            if (paragraph.startsWith("## ")) {
              return <h2 key={i} className="text-xl font-semibold mt-6 mb-3">{paragraph.replace("## ", "")}</h2>;
            }
            if (paragraph.startsWith("- ")) {
              return (
                <ul key={i} className="list-disc list-inside mb-4">
                  {paragraph.split("- ").filter(Boolean).map((item, j) => (
                    <li key={j} className="mb-1">{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="mb-4 leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>
        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-slate-600 mb-4">
            Ready to generate descriptions for your Shopify store?
          </p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-cyan-600 to-blue-700">
              Try descgen Free for 7 Days
            </Button>
          </Link>
        </div>
      </article>
    </main>
  );
}
