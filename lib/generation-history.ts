import type { SupabaseClient } from "@supabase/supabase-js";
import { isTemplateId, type ProductData, type TemplateId } from "@/lib/product-templates";

export const HISTORY_PAGE_SIZE = 20;

export interface GenerationHistoryItem {
  id: string;
  template_id: TemplateId;
  product_name: string;
  result: string;
  features: string[] | null;
  keywords: string[] | null;
  target_audience: string | null;
  category: string | null;
  tone: string | null;
  created_at: string;
}

const fields = "id,template_id,product_name,result,features,keywords,target_audience,category,tone,created_at";

function ownedGenerations(supabase: SupabaseClient, userId: string) {
  return supabase.from("generations").select(fields).eq("user_id", userId);
}

export function parseHistoryPage(input: unknown) {
  const page = typeof input === "string" && /^\d+$/.test(input) ? Number(input) : 1;
  return Number.isSafeInteger(page) && page >= 1 && page <= 10_000 ? page : 1;
}

export async function listGenerations(supabase: SupabaseClient, userId: string, page: number) {
  const offset = (page - 1) * HISTORY_PAGE_SIZE;
  const { data, error } = await ownedGenerations(supabase, userId)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(offset, offset + HISTORY_PAGE_SIZE)
    .overrideTypes<GenerationHistoryItem[], { merge: false }>();
  return {
    items: data?.slice(0, HISTORY_PAGE_SIZE) ?? [],
    hasNext: (data?.length ?? 0) > HISTORY_PAGE_SIZE,
    error,
  };
}

export async function findGeneration(supabase: SupabaseClient, userId: string, id: string) {
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) {
    return { data: null, error: null };
  }
  return ownedGenerations(supabase, userId)
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<GenerationHistoryItem | null, { merge: false }>();
}

export function restoreProduct(item: GenerationHistoryItem): ProductData | null {
  const tone = item.tone;
  if (!isTemplateId(item.template_id) || !item.features?.length || !item.category || !item.target_audience ||
    (tone !== "friendly" && tone !== "professional" && tone !== "luxury")) {
    return null;
  }
  return {
    productName: item.product_name,
    category: item.category,
    targetAudience: item.target_audience,
    features: item.features,
    keywords: item.keywords ?? [],
    tone,
  };
}
