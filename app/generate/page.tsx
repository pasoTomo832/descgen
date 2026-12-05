import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSubscription } from "@/lib/subscriptions";
import { findGeneration, restoreProduct } from "@/lib/generation-history";
import { GeneratorForm } from "./generator-form";

export default async function GeneratePage({
  searchParams,
}: {
  searchParams: Promise<{ restore?: string | string[] }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/generate");

  const { restore } = await searchParams;
  const [subscription, saved] = await Promise.all([
    getSubscription(supabase, user.id),
    typeof restore === "string" ? findGeneration(supabase, user.id, restore) : null,
  ]);
  const product = saved?.data && restoreProduct(saved.data);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
          Generate a product description
        </h1>
        {subscription.error ? (
          <p role="alert">Couldn't check your plan. Reload the page to try again.</p>
        ) : (
          <>
            {restore && !product && (
              <p role="status" className="mb-5 text-sm text-slate-600">
                The original inputs for this generation are unavailable.
              </p>
            )}
            <GeneratorForm
              key={saved?.data?.id ?? "new"}
              isPro={Boolean(subscription.data)}
              initialProduct={product || undefined}
              initialTemplate={product ? saved?.data?.template_id : undefined}
            />
          </>
        )}
      </div>
    </main>
  );
}
