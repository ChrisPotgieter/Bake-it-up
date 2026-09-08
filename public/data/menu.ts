// data/menu.ts
export type SizeOption = { id: string; label: string };
export type VariantOption = { id: string; label: string; description?: string,image?: string; };

export type QuantityTier = {
  id: string;
  quantity: number; // 1 for "per cookie/item"
  label: string; // "Per cookie", "For 6 cookies"
  // prices[variantId][sizeId] = number, or "quote" when it's ask-for-quote-only
  prices: Record<string, Record<string, number | "quote">>;
};

export type MenuCategory = {
  id: string;
  name: string;
  icon: "cookie" | "brownie";
  sizes: SizeOption[];
  variants: VariantOption[];
  quantityTiers: QuantityTier[];
  notes?: string[];
  requiresDesignNote?: boolean;
  image?: string;
};

export const MENU: MenuCategory[] = [
  {
    id: "royal-iced",
    name: "Royal Iced Cookies",
    icon: "cookie",
    image: "/multipleRoyal.png",
    requiresDesignNote: true,
    sizes: [
      { id: "regular", label: "Regular ±4–8cm" },
      { id: "large", label: "Large ±8–12cm" },
    ],
    variants: [
      { id: "simple", label: "Simple Cookies", description: "1–3 colours, standard designs & shape" ,image: "/royalIced.png"},
      { id: "detailed", label: "Detailed Cookies", description: "Multiple colours, detailed designs, character or special shape" ,image: "/detailedRoyalIced.png" },
      { id: "mix", label: "Mix or Custom Cookies", description: "Combination of styles — priced on request" ,image: "/multipleCookies.png" },
    ],
    quantityTiers: [
      {
        id: "per-cookie",
        quantity: 1,
        label: "Per cookie",
        prices: {
          simple: { regular: 16, large: 20 },
          detailed: { regular: 20, large: 24 },
        },
      },
      {
        id: "six",
        quantity: 6,
        label: "For 6 cookies",
        prices: {
          simple: { regular: 90, large: 115 },
          detailed: { regular: 115, large: 140 },
          mix: { regular: "quote", large: "quote" },
        },
      },
      {
        id: "twelve",
        quantity: 12,
        label: "For 12 cookies",
        prices: {
          simple: { regular: 170, large: 220 },
          detailed: { regular: 220, large: 270 },
          mix: { regular: "quote", large: "quote" },
        },
      },
      {
        id: "twentyfour",
        quantity: 24,
        label: "For 24 cookies",
        prices: {
          simple: { regular: 320, large: 420 },
          detailed: { regular: 420, large: 520 },
          mix: { regular: "quote", large: "quote" },
        },
      },
      {
        id: "fifty",
        quantity: 50,
        label: "For 50 cookies",
        prices: {
          simple: { regular: 620, large: 820 },
          detailed: { regular: 820, large: 1000 },
          mix: { regular: "quote", large: "quote" },
        },
      },
    ],
  },

  {
    id: "various-cookies",
    name: "Various Cookies",
    icon: "cookie",
     image: "/multipleCookies.png",
    sizes: [
      { id: "regular", label: "Regular ±8cm" },
      { id: "giant", label: "Giant ±15cm" },
    ],
    variants: [
      { id: "butter", label: "Butter Cookies" , image: "/ButterCookie.png" },
      { id: "choc-dipped", label: "Choc Dipped Butter Cookies", description: "White, Milk or Caramel", image: "/chocDipped.png" },
      { id: "chewy-choc-chip", label: "Chewy Choc Chip Cookies", image: "/chewyChoc.png" },
      { id: "peanut-butter", label: "Peanut Butter Cookies", image: "/peanutButter.png" },
    ],
    quantityTiers: [
      {
        id: "per-cookie",
        quantity: 1,
        label: "Per cookie",
        prices: {
          butter: { regular: 10, giant: 20 },
          "choc-dipped": { regular: 15, giant: 25 },
          "chewy-choc-chip": { regular: 15, giant: 25 },
          "peanut-butter": { regular: 15, giant: 25 },
        },
      },
      {
        id: "ten",
        quantity: 10,
        label: "For 10 cookies",
        prices: {
          butter: { regular: 90, giant: 190 },
          "choc-dipped": { regular: 140, giant: 240 },
          "chewy-choc-chip": { regular: 140, giant: 240 },
          "peanut-butter": { regular: 140, giant: 240 },
        },
      },
      {
        id: "eighteen",
        quantity: 18,
        label: "For 18 cookies",
        prices: {
          butter: { regular: 150, giant: 330 },
          "choc-dipped": { regular: 240, giant: 420 },
          "chewy-choc-chip": { regular: 240, giant: 420 },
          "peanut-butter": { regular: 240, giant: 420 },
        },
      },
      {
        id: "thirtysix",
        quantity: 36,
        label: "For 36 cookies",
        prices: {
          butter: { regular: 270, giant: 630 },
          "choc-dipped": { regular: 450, giant: 820 },
          "chewy-choc-chip": { regular: 450, giant: 820 },
          "peanut-butter": { regular: 450, giant: 820 },
        },
      },
    ],
  },
  {
    id: "brownies",
    name: "Brownies",
    icon: "brownie",
    image: "/multipleBrownies.png",
    sizes: [
      { id: "standard", label: "Standard" },
      { id: "gourmet", label: "Gourmet" },
    ],
    variants: [
      { id: "brownies", label: "Brownies" , image: "/brownies.png" },
      { id: "blondies", label: "Blondies", image: "/blondies.png" },
    ],
    quantityTiers: [
      {
        id: "per-item",
        quantity: 1,
        label: "Per item",
        prices: {
          brownies: { standard: 20, gourmet: 30 },
          blondies: { standard: 20, gourmet: 30 },
        },
      },
    ],
  },
];

export const formatZAR = (value: number) =>
  new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  }).format(value);

export const getPrice = (
  category: MenuCategory,
  tierId: string,
  variantId: string,
  sizeId: string
): number | "quote" | undefined => {
  const tier = category.quantityTiers.find((t) => t.id === tierId);
  return tier?.prices[variantId]?.[sizeId];
};

// Which variants actually have a price defined for a given tier
export const variantsForTier = (category: MenuCategory, tierId: string) => {
  const tier = category.quantityTiers.find((t) => t.id === tierId);
  if (!tier) return [];
  return category.variants.filter((v) => tier.prices[v.id]);
};