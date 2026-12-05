"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FREE_MONTHLY_LIMIT, productLimits, templates, type ProductData, type TemplateId } from "@/lib/product-templates";

const templateIds = Object.keys(templates) as TemplateId[];

export function GeneratorForm({ isPro, initialProduct, initialTemplate }: {
  isPro: boolean;
  initialProduct?: ProductData;
  initialTemplate?: TemplateId;
}) {
  const templateLocked = initialTemplate && templates[initialTemplate].proOnly && !isPro;
  const [templateId, setTemplateId] = useState<TemplateId>(initialTemplate && !templateLocked ? initialTemplate : "casual");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ result: string; template: string } | null>(null);
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const features = String(form.get("features")).split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const keywords = String(form.get("keywords")).split(",").map((keyword) => keyword.trim()).filter(Boolean);
    setError("");
    setCopyMessage("");
    if (!features.length || features.length > productLimits.listCount || keywords.length > productLimits.listCount ||
      features.some((feature) => feature.length > productLimits.feature) ||
      keywords.some((keyword) => keyword.length > productLimits.keyword)) {
      setError("Enter 1–10 features and up to 10 keywords. Use up to 240 characters per feature and 80 per keyword.");
      return;
    }
    setPending(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId,
          productData: {
            productName: form.get("productName"),
            category: form.get("category"),
            targetAudience: form.get("targetAudience"),
            tone: form.get("tone"),
            features,
            keywords,
          },
        }),
      });
      if (response.status === 401) {
        window.location.assign("/login?next=/generate");
        return;
      }
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Generation failed. Please try again.");
        return;
      }
      setResult(data);
    } catch {
      setError("Generation failed. Please try again.");
    } finally {
      setPending(false);
    }
  }

  async function copyResult() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.result);
      setCopyMessage("Copied to clipboard.");
    } catch {
      setCopyMessage("Couldn't copy automatically. Select the text to copy it.");
    }
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
      <form onSubmit={generate} className="space-y-5 rounded-xl border bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-600">
            {isPro ? "Pro · Unlimited generations" : `Free plan · ${FREE_MONTHLY_LIMIT} generations per month`}
          </p>
          {!isPro && <Link href="/#pro" className="text-sm font-medium text-cyan-800 underline">Upgrade to Pro</Link>}
        </div>
        {templateLocked && (
          <p className="text-sm text-slate-600">
            The original template requires Pro. Your inputs are ready to use with a free template.
          </p>
        )}

        <fieldset disabled={pending} className="space-y-2">
          <legend className="mb-2 text-sm font-semibold">Template</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {templateIds.map((id) => {
              const template = templates[id];
              const locked = template.proOnly && !isPro;
              return (
                <label key={id} className="flex gap-2 rounded-lg border p-3 has-checked:border-cyan-700 has-checked:bg-cyan-50 has-disabled:opacity-60">
                  <input type="radio" name="template" value={id} checked={id === templateId}
                    onChange={() => setTemplateId(id)} disabled={locked} className="mt-1 self-start accent-cyan-700" />
                  <span>
                    <span className="block text-sm font-semibold">{template.name}{locked && " · Pro"}</span>
                    <span className="text-xs text-slate-600">{template.description}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="generation-name">Product name</Label>
          <Input id="generation-name" name="productName" defaultValue={initialProduct?.productName} maxLength={productLimits.name} placeholder="e.g. Organic Face Serum" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="generation-category">Category</Label>
            <Input id="generation-category" name="category" defaultValue={initialProduct?.category} maxLength={productLimits.category} placeholder="e.g. face serum" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="generation-tone">Tone</Label>
            <select id="generation-tone" name="tone" defaultValue={initialProduct?.tone ?? "friendly"} className="h-9 w-full rounded-lg border bg-white px-3 text-sm">
              <option value="friendly">Friendly</option>
              <option value="professional">Professional</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="generation-audience">Target audience</Label>
          <Input id="generation-audience" name="targetAudience" defaultValue={initialProduct?.targetAudience} maxLength={productLimits.audience} placeholder="e.g. busy professionals" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="generation-features">Features · one per line</Label>
          <Textarea id="generation-features" name="features" defaultValue={initialProduct?.features.join("\n")} rows={4} maxLength={(productLimits.feature + 1) * productLimits.listCount}
            placeholder={"Fragrance-free formula\nRecyclable glass bottle"} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="generation-keywords">Keywords · optional, comma-separated</Label>
          <Input id="generation-keywords" name="keywords" defaultValue={initialProduct?.keywords.join(", ")} maxLength={(productLimits.keyword + 2) * productLimits.listCount}
            placeholder="e.g. vegan skincare, sensitive skin" />
        </div>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <Button className="w-full bg-cyan-700 text-white hover:bg-cyan-800" type="submit" disabled={pending}>
          {pending ? "Generating…" : "Generate description"}
        </Button>
      </form>

      <section aria-labelledby="preview-title" className="rounded-xl border bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="preview-title" className="text-lg font-semibold">Preview</h2>
          <Button type="button" variant="outline" onClick={copyResult} disabled={!result}>Copy</Button>
        </div>
        {result ? (
          <div className="mt-4 space-y-3">
            <p className="text-sm text-slate-600">{result.template}</p>
            <div aria-live="polite" className="whitespace-pre-wrap break-words text-sm leading-relaxed">{result.result}</div>
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-600">Your description will appear here.</p>
        )}
        {copyMessage && <p role="status" className="mt-3 text-sm text-slate-600">{copyMessage}</p>}
      </section>
    </div>
  );
}
