import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { listGenerations, parseHistoryPage } from "@/lib/generation-history";
import { HistoryItem } from "./history-item";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");

  const page = parseHistoryPage((await searchParams).page);
  const { items, hasNext, error } = await listGenerations(supabase, user.id, page);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Generation history</h1>
          <Link href="/generate" className="rounded-lg bg-cyan-700 px-4 py-2 text-sm font-medium text-white hover:bg-cyan-800">
            New generation
          </Link>
        </header>

        {error ? (
          <p role="alert" className="rounded-xl border bg-white p-5 text-red-700">
            Couldn't load your history. Reload the page to try again.
          </p>
        ) : (
          <>
            {items.length > 0 ? (
              <ul className="space-y-3">
                {items.map((item) => <li key={item.id}><HistoryItem item={item} /></li>)}
              </ul>
            ) : (
              <p className="rounded-xl border bg-white p-5 text-slate-600">
                {page === 1 ? "No generations yet." : "No generations on this page."}
              </p>
            )}

            {(page > 1 || hasNext) && (
              <nav aria-label="History pages" className="mt-6 flex items-center gap-5 text-sm">
                {page > 1 && <Link href={page === 2 ? "/dashboard" : `/dashboard?page=${page - 1}`} className="text-cyan-800 underline">Previous</Link>}
                <span>Page {page}</span>
                {hasNext && page < 10_000 && <Link href={`/dashboard?page=${page + 1}`} className="text-cyan-800 underline">Next</Link>}
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  );
}
