"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { restoreProduct, type GenerationHistoryItem } from "@/lib/generation-history";
import { isTemplateId, templates } from "@/lib/product-templates";

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export function HistoryItem({ item }: { item: GenerationHistoryItem }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const product = restoreProduct(item);
  const templateName = isTemplateId(item.template_id) ? templates[item.template_id].name : item.template_id;

  async function copy() {
    setError("");
    setNotice("");
    try {
      await navigator.clipboard.writeText(item.result);
      setNotice("Copied to clipboard.");
    } catch {
      setError("Couldn't copy automatically. Select the description to copy it.");
    }
  }

  async function regenerate() {
    if (!product) return;
    setPending(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateId: item.template_id, productData: product }),
      });
      if (response.status === 401) {
        router.push("/login?next=/dashboard");
        return;
      }
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Couldn't regenerate this description.");
        return;
      }
      setNotice("A new generation was saved to your history.");
      router.refresh();
    } catch {
      setError("Couldn't regenerate this description. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <details className="rounded-xl border bg-white">
      <summary className="cursor-pointer rounded-xl p-4 focus-visible:outline-2 focus-visible:outline-cyan-700">
        <span className="ml-2 font-semibold text-slate-900">{item.product_name}</span>
        <span className="mt-1 block pl-6 text-sm text-slate-600">
          {templateName} · <time dateTime={item.created_at}>{dateFormat.format(new Date(item.created_at))} UTC</time>
        </span>
      </summary>
      <div className="space-y-4 border-t p-4">
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{item.result}</p>
        {product ? (
          <dl className="grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div><dt className="font-semibold">Category</dt><dd>{product.category}</dd></div>
            <div><dt className="font-semibold">Target audience</dt><dd>{product.targetAudience}</dd></div>
            <div><dt className="font-semibold">Tone</dt><dd className="capitalize">{product.tone}</dd></div>
            {product.keywords.length > 0 && <div><dt className="font-semibold">Keywords</dt><dd>{product.keywords.join(", ")}</dd></div>}
            <div className="sm:col-span-2">
              <dt className="font-semibold">Features</dt>
              <dd><ul className="list-disc pl-5">{product.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul></dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-slate-600">The original inputs were unavailable for this generation.</p>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline" onClick={copy}>Copy</Button>
          {product && (
            <>
              <Button type="button" variant="outline" disabled={pending} onClick={regenerate}>
                {pending ? "Regenerating…" : "Regenerate"}
              </Button>
              <Link href={`/generate?restore=${item.id}`} className="text-sm font-medium text-cyan-800 underline">
                Edit &amp; Regenerate
              </Link>
            </>
          )}
        </div>
        {notice && <p role="status" className="text-sm text-slate-600">{notice}</p>}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      </div>
    </details>
  );
}
