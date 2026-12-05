import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthNavigation } from "@/app/auth/navigation";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/site-metadata";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  verification: { google: "_Xvq7qjvGY-mk9eNdJMJh5ltYJlNtBXGfzj6FnUu3GM" },
  metadataBase: new URL(SITE_URL),
  title: {
    default: "descgen — Product Description Generator for Shopify",
    template: "%s | descgen",
  },
  description:
    "Generate Shopify product descriptions from your product details. Choose a template, set the tone, and copy the result.",
  keywords: [
    "shopify product description generator",
    "shopify seo",
    "product description writer",
    "ecommerce copywriting",
  ],
  openGraph: {
    siteName: "descgen",
    title: "descgen — Product Description Generator for Shopify",
    description:
      "Generate Shopify product descriptions from your product details. Preview the result before you copy it.",
    type: "website",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [SOCIAL_IMAGE],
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
