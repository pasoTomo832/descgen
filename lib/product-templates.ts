export type Tone = "friendly" | "professional" | "luxury";

export interface ProductData {
  productName: string;
  category: string;
  targetAudience: string;
  features: string[];
  keywords: string[];
  tone: Tone;
}

const opening: Record<Tone, string> = {
  friendly: "Meet",
  professional: "Introducing",
  luxury: "Discover",
};

function highlights(features: string[]) {
  return features.map((feature) => `• ${feature}`).join("\n");
}

function withKeywords(description: string, keywords: string[]) {
  return keywords.length ? `${description}\n\nKeywords: ${keywords.join(", ")}` : description;
}

export const templates = {
  casual: {
    name: "Casual",
    description: "Friendly and approachable.",
    proOnly: false,
    generate: (data: ProductData) => withKeywords(
      `${opening[data.tone]} ${data.productName}, a ${data.category} for ${data.targetAudience}.\n\nWhat makes it special\n${highlights(data.features)}`,
      data.keywords,
    ),
  },
  formal: {
    name: "Formal",
    description: "A structured product overview.",
    proOnly: false,
    generate: (data: ProductData) => withKeywords(
      `${opening[data.tone]} ${data.productName}\n\nDesigned for ${data.targetAudience}.\n\nCategory: ${data.category}\n\nKey features\n${data.features.map((feature, i) => `${i + 1}. ${feature}`).join("\n")}`,
      data.keywords,
    ),
  },
  seo: {
    name: "SEO Optimized",
    description: "Includes your search keywords.",
    proOnly: true,
    generate: (data: ProductData) => withKeywords(
      `${data.productName} | ${data.category}\n\n${opening[data.tone]} ${data.productName}, designed for ${data.targetAudience}.\n\nProduct highlights\n${highlights(data.features)}`,
      data.keywords,
    ),
  },
  minimal: {
    name: "Minimal",
    description: "A short, scannable description.",
    proOnly: true,
    generate: (data: ProductData) =>
      `${data.productName}\n\n${data.features.join(" · ")}\n\n${data.category} for ${data.targetAudience}.`,
  },
  story: {
    name: "Storytelling",
    description: "Introduces the product through its audience.",
    proOnly: true,
    generate: (data: ProductData) => withKeywords(
      `Picture ${data.targetAudience} looking for a ${data.category} that fits their needs.\n\n${opening[data.tone]} ${data.productName}.\n\n${data.features.join("\n")}`,
      data.keywords,
    ),
  },
};

export type TemplateId = keyof typeof templates;

export function isTemplateId(value: unknown): value is TemplateId {
  return typeof value === "string" && Object.hasOwn(templates, value);
}

export const FREE_MONTHLY_LIMIT = 3;

export const productLimits = {
  name: 120,
  category: 100,
  audience: 160,
  feature: 240,
  keyword: 80,
  listCount: 10,
};
