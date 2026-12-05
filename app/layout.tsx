import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthNavigation } from "@/app/auth/navigation";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  verification: { google: "_Xvq7qjvGY-mk9eNdJMJh5ltYJlNtBXGfzj6FnUu3GM" },
  title: "descgen — AI Product Description Generator for Shopify",
  description:
    "Generate SEO-optimized product descriptions for your Shopify store in seconds. 20+ categories, formal & casual tones. Start your 7-day free trial.",
  keywords: [
    "shopify product description generator",
    "ai product description",
    "shopify seo",
    "product description writer",
    "ecommerce copywriting",
  ],
  openGraph: {
    title: "descgen — AI Product Description Generator for Shopify",
    description:
      "Generate SEO-optimized product descriptions in seconds. 20+ categories. Start free.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthNavigation />
        {children}
      </body>
    </html>
  );
}
