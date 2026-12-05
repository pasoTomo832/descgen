import { createClient } from "@/lib/supabase/server";
import { listGenerations, parseHistoryPage } from "@/lib/generation-history";

export async function GET(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const headers = { "Cache-Control": "private, no-store" };
  if (!user) {
    return Response.json({ error: "Log in to view your generation history." }, { status: 401, headers });
  }

  const page = parseHistoryPage(new URL(request.url).searchParams.get("page"));
  const { items, hasNext, error } = await listGenerations(supabase, user.id, page);
  if (error) {
    console.error("Failed to load generation history", error.code);
    return Response.json({ error: "Couldn't load your generation history." }, { status: 500, headers });
  }

  return Response.json({ history: items, page, hasNext }, { headers });
}
