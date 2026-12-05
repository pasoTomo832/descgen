import { templates, categories, Template } from "@/data/templates";

export interface GenerationInput {
  productName: string;
  category: string;
  tone: "formal" | "casual";
  material?: string;
  feature1?: string;
  feature2?: string;
  occasion?: string;
  targetUser?: string;
  useCase?: string;
  ingredient1?: string;
  ingredient2?: string;
  skinType?: string;
  petType?: string;
  activity1?: string;
  activity2?: string;
  room?: string;
  adjective?: string;
}

export function generateDescription(input: GenerationInput): string {
  const { productName, category, tone } = input;

  let template = templates.find(
    (t: Template) => t.category === category && t.tone === tone
  );

  if (!template) {
    template = templates.find(
      (t: Template) => t.category === "default" && t.tone === tone
    );
  }

  if (!template) {
    template = templates.find((t: Template) => t.category === "default" && t.tone === "casual")!;
  }

  const adjective = input.adjective ||
    template.keywords[Math.floor(Math.random() * template.keywords.length)];

  let description = template.template
    .replace(/{productName}/g, productName)
    .replace(/{material}/g, input.material || "high-quality materials")
    .replace(/{feature1}/g, input.feature1 || "superior craftsmanship")
    .replace(/{feature2}/g, input.feature2 || "thoughtful design")
    .replace(/{occasion}/g, input.occasion || "any occasion")
    .replace(/{targetUser}/g, input.targetUser || "discerning customers")
    .replace(/{useCase}/g, input.useCase || "daily use")
    .replace(/{ingredient1}/g, input.ingredient1 || "premium ingredients")
    .replace(/{ingredient2}/g, input.ingredient2 || "natural extracts")
    .replace(/{skinType}/g, input.skinType || "all skin types")
    .replace(/{petType}/g, input.petType || "pets")
    .replace(/{activity1}/g, input.activity1 || "everyday activities")
    .replace(/{activity2}/g, input.activity2 || "special occasions")
    .replace(/{room}/g, input.room || "your home")
    .replace(/{adjective}/g, adjective);

  return description;
}

export function generateSEOKeywords(productName: string, category: string): string[] {
  const cat = categories.find((c: { value: string; label: string }) => c.value === category);
  const baseKeywords = [
    productName.toLowerCase(),
    "shopify product description",
    "product description generator",
    "seo optimized description",
    cat?.label.toLowerCase() || "product",
  ];

  const extendedKeywords: Record<string, string[]> = {
    clothing: ["fashion", "apparel", "outfit", "wardrobe", "style"],
    electronics: ["gadget", "tech", "device", "digital", "smart"],
    food: ["gourmet", "organic", "delicious", "artisan", "fresh"],
    furniture: ["home decor", "interior", "living space", "modern"],
    beauty: ["skincare", "cosmetics", "self-care", "beauty routine"],
    jewelry: ["accessories", "fashion jewelry", "elegant", "gift"],
    shoes: ["footwear", "sneakers", "comfort", "fashion shoes"],
    default: ["best", "premium", "quality", "recommended"],
  };

  return [...baseKeywords, ...(extendedKeywords[category] || extendedKeywords.default)];
}

export { categories, type Template };
