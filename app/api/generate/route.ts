import { createClient as createServiceClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { isTemplateId, productLimits, templates, type ProductData } from "@/lib/product-templates";

function readText(value: unknown, max: number) {
  if (typeof value !== "string" || value.length > max) return null;
  return value.trim() || null;
}

function readList(value: unknown, max: number) {
  if (!Array.isArray(value) || value.length > productLimits.listCount) return null;
  const entries = value.map((item) => readText(item, max));
  return entries.every((item) => item !== null) ? entries : null;
}

function readProduct(value: unknown): ProductData | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const productName = readText(data.productName, productLimits.name);
  const category = readText(data.category, productLimits.category);
  const targetAudience = readText(data.targetAudience, productLimits.audience);
  const features = readList(data.features, productLimits.feature);
  const keywords = readList(data.keywords, productLimits.keyword);
  const { tone } = data;
  if (!productName || !category || !targetAudience || !features?.length || !keywords) return null;
  if (tone !== "friendly" && tone !== "professional" && tone !== "luxury") return null;
  return { productName, category, targetAudience, features, keywords, tone };
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Log in to generate a description." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const templateId = body?.templateId;
  const product = readProduct(body?.productData);
  if (!isTemplateId(templateId) || !product) {
    return Response.json({ error: "Choose a template and enter valid product details." }, { status: 400 });
  }

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    return Response.json({ error: "Generation is temporarily unavailable." }, { status: 503 });
  }

  const template = templates[templateId];
  const result = template.generate(product);
  const service = createServiceClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await service.rpc("record_generation", {
    p_user_id: user.id,
    p_template_id: templateId,
    p_product_name: product.productName,
    p_result: result,
    p_features: product.features,
    p_keywords: product.keywords,
    p_target_audience: product.targetAudience,
    p_category: product.category,
    p_tone: product.tone,
  });

  if (error || !data) {
    console.error("Failed to record generation", error?.code);
    return Response.json({ error: "Couldn't save your generation. Please try again." }, { status: 500 });
  }
  if (data === "pro_required") {
    return Response.json({ error: "This template requires Pro." }, { status: 403 });
  }
  if (data === "limit_reached") {
    return Response.json({ error: "You've used all 3 free generations this month." }, { status: 429 });
  }

  return Response.json({ result, template: template.name });
}
