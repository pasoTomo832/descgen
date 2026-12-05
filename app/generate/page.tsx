import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSubscription } from "@/lib/subscriptions";
import { GeneratorForm } from "./generator-form";

export default async function GeneratePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/generate");

  const { data, error } = await getSubscription(supabase, user.id);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
          Generate a product description
        </h1>
        {error ? (
          <p role="alert">Couldn't check your plan. Reload the page to try again.</p>
        ) : (
          <GeneratorForm isPro={Boolean(data)} />
        )}
      </div>
    </main>
  );
}
