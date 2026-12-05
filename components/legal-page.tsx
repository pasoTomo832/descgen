import type { ReactNode } from "react";
import { LEGAL_LAST_UPDATED } from "@/lib/site-metadata";

const lastUpdatedLabel = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(LEGAL_LAST_UPDATED));

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-slate-600">
        Last updated <time dateTime={LEGAL_LAST_UPDATED}>{lastUpdatedLabel}</time>
      </p>
      <div className="mt-8 space-y-7 leading-relaxed text-slate-700 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_p+p]:mt-3 [&_a]:text-cyan-800 [&_a]:underline">
        {children}
      </div>
    </main>
  );
}
