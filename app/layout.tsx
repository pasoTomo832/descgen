import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthNavigation } from "@/app/auth/navigation";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  verification: { google: "_Xvq7qjvGY-mk9eNdJMJh5ltYJlNtBXGfzj6FnUu3GM" },
  title: "descgen — Product Description Generator for Shopify",
  description:
    "Generate Shopify product descriptions from your product details. Choose a template, set the tone, and copy the result.",
  keywords: [
    "shopify product description generator",
    "shopify seo",
    "product description writer",
    "ecommerce copywriting",
  ],
  openGraph: {
    title: "descgen — Product Description Generator for Shopify",
    description:
      "Generate Shopify product descriptions from your product details. Preview the result before you copy it.",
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
