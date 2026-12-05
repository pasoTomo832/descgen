"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { generateDescription, generateSEOKeywords, categories } from "@/lib/generator";
import { Wand2, Copy, Check, Sparkles, Tag } from "lucide-react";
import { PRO_MONTHLY_PRICE } from "@/lib/pricing";

export default function Home() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("clothing");
  const [tone, setTone] = useState<"formal" | "casual">("formal");
  const [material, setMaterial] = useState("");
  const [feature1, setFeature1] = useState("");
  const [feature2, setFeature2] = useState("");
  const [generated, setGenerated] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkoutPending, setCheckoutPending] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const handleCheckout = async () => {
    setCheckoutPending(true);
    setCheckoutError("");
    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      if (response.status === 401) {
        window.location.assign("/login");
        return;
      }
      if (!response.ok) throw new Error("Checkout request failed");
      const { url } = await response.json();
      if (typeof url !== "string" || !url) throw new Error("Checkout URL missing");
      window.location.assign(url);
    } catch {
      setCheckoutError("Couldn't open Stripe Checkout. Please try again.");
      setCheckoutPending(false);
    }
  };

  const handleGenerate = () => {
    if (!productName.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const desc = generateDescription({
        productName,
        category,
        tone,
        material: material || undefined,
        feature1: feature1 || undefined,
        feature2: feature2 || undefined,
      });
      const seo = generateSEOKeywords(productName, category);
      setGenerated(desc);
      setKeywords(seo);
      setLoading(false);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <section className="py-16 px-4 text-center bg-gradient-to-r from-cyan-600 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          AI Product Description Generator for Shopify
        </h1>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
          Generate SEO-optimized product descriptions in seconds. 
          No writing skills needed. Start your free trial today.
        </p>
        <div className="mt-6 flex justify-center gap-4 text-sm opacity-80">
          <span>{PRO_MONTHLY_PRICE}/month after 7-day free trial</span>
          <span>|</span>
          <span>Cancel anytime</span>
        </div>
      </section>

      <section className="py-12 px-4 max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Wand2 className="w-5 h-5 text-cyan-600" />
              Generate Your Product Description
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="productName">Product Name *</Label>
                <Input
                  id="productName"
                  placeholder="e.g. Vintage Leather Crossbody Bag"
                  value={productName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProductName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select value={category} onValueChange={(value) => { if (value !== null) setCategory(value); }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat: { value: string; label: string }) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tone *</Label>
                <Select
                  value={tone}
                  onValueChange={(value) => { if (value === "formal" || value === "casual") setTone(value); }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="formal">Formal / Professional</SelectItem>
                    <SelectItem value="casual">Casual / Friendly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="material">Material (optional)</Label>
                <Input
                  id="material"
                  placeholder="e.g. genuine leather, organic cotton"
                  value={material}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMaterial(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="feature1">Key Feature 1 (optional)</Label>
                <Input
                  id="feature1"
                  placeholder="e.g. adjustable strap"
                  value={feature1}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFeature1(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="feature2">Key Feature 2 (optional)</Label>
                <Input
                  id="feature2"
                  placeholder="e.g. multiple compartments"
                  value={feature2}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFeature2(e.target.value)}
                />
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!productName.trim() || loading}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-700 hover:to-blue-800"
              size="lg"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 mr-2" />
                  Generate Description
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {generated && (
          <Card className="mt-6 shadow-lg border-cyan-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-lg">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-600" />
                  Generated Description
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  className="flex items-center gap-1"
                >
                  {copied ? (
                    <><Check className="w-4 h-4" /> Copied</>
                  ) : (
                    <><Copy className="w-4 h-4" /> Copy</>
                  )}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={generated}
                readOnly
                className="min-h-[120px] resize-none bg-slate-50"
              />
              <div>
                <div className="flex items-center gap-2 mb-2 text-sm font-medium text-slate-700">
                  <Tag className="w-4 h-4" />
                  Suggested SEO Keywords
                </div>
                <div className="flex flex-wrap gap-2">
                  {keywords.map((kw) => (
                    <Badge
                      key={kw}
                      variant="secondary"
                      className="cursor-pointer hover:bg-cyan-100"
                      onClick={() => {
                        navigator.clipboard.writeText(kw);
                      }}
                    >
                      {kw}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "⚡",
              title: "Instant Generation",
              desc: "Create professional product descriptions in under 10 seconds. No writing skills required.",
            },
            {
              icon: "🎯",
              title: "SEO Optimized",
              desc: "Every description is crafted with search engines in mind. Rank higher on Google.",
            },
            {
              icon: "🎨",
              title: "20+ Categories",
              desc: "From clothing to electronics, beauty to furniture. Covers every Shopify niche.",
            },
          ].map((f) => (
            <Card key={f.title} className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-slate-50">
        <div className="max-w-md mx-auto">
          <Card className="border-2 border-cyan-500 shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Pro Plan</CardTitle>
              <div className="text-4xl font-bold text-cyan-700">
                {PRO_MONTHLY_PRICE}<span className="text-lg font-normal text-slate-500">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Unlimited description generation",
                "20+ product categories",
                "Formal & casual tone options",
                "SEO keyword suggestions",
                "7-day free trial",
                "Cancel anytime",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {item}
                </div>
              ))}
              <Button
                className="w-full mt-4 bg-gradient-to-r from-cyan-600 to-blue-700"
                disabled={checkoutPending}
                onClick={handleCheckout}
              >
                {checkoutPending ? "Opening Checkout…" : "Start Free Trial"}
              </Button>
              {checkoutError && <p role="alert" className="text-sm text-red-700">{checkoutError}</p>}
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="py-8 px-4 text-center text-sm text-slate-500 bg-slate-100">
        <p>&copy; 2026 descgen. All rights reserved.</p>
        <p className="mt-1">Made for Shopify store owners worldwide.</p>
      </footer>
    </main>
  );
}
