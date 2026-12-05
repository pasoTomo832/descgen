"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { PRO_MONTHLY_PRICE } from "@/lib/pricing";

export default function Home() {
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

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <section className="py-16 px-4 text-center bg-gradient-to-r from-cyan-600 to-blue-700 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Product Description Generator for Shopify
        </h1>
        <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
          Turn your product details into descriptions you can preview and copy.
        </p>
        <Link href="/generate" className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-cyan-800 hover:bg-cyan-50">
          Generate a description
        </Link>
        <div className="mt-6 flex justify-center gap-4 text-sm opacity-80">
          <span>{PRO_MONTHLY_PRICE}/month after 7-day free trial</span>
          <span>|</span>
          <span>Cancel anytime</span>
        </div>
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
              desc: "Use the SEO template to include your product and search keywords in a structured description."
            },
            {
              icon: "🎨",
              title: "Any Product Category",
              desc: "Enter the category, features, and audience that fit your product.",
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

      <section id="pro" className="py-12 px-4 bg-slate-50">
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
                "Five description templates",
                "Friendly, professional, and luxury tones",
                "SEO template with your keywords",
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
              <p className="text-center text-sm text-slate-600">
                Review the <Link href="/terms" className="underline">Terms of Service</Link> and{" "}
                <Link href="/privacy" className="underline">Privacy Policy</Link> before starting a trial.
              </p>
              {checkoutError && <p role="alert" className="text-sm text-red-700">{checkoutError}</p>}
            </CardContent>
          </Card>
        </div>
      </section>

    </main>
  );
}
