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
      { id: "regular", label: "Regular 70g" },
      { id: "giant", label: "Giant 100g" },
    ],
    variants: [
      { id: "simple", label: "Basic Cookie", description: "1–3 colours, standard designs & shape", image: "/royalIced.png" },
      { id: "detailed", label: "Very Detailed Cookie", description: "Multiple colours, detailed designs, character or special shape", image: "/detailedRoyalIced.png" },
    ],
    quantityTiers: [
      {
        id: "per-cookie",
        quantity: 1,
        label: "Per cookie",
        prices: {
          simple: { regular: 16, giant: 20 },
          detailed: { regular: 20, giant: 24 },
        },
      },
      {
        id: "six",
        quantity: 6,
        label: "For 6 cookies",
        prices: {
          simple: { regular: 90, giant: 115 },
          detailed: { regular: 115, giant: 140 },
        },
      },
      {
        id: "twelve",
        quantity: 12,
        label: "For 12 cookies",
        prices: {
          simple: { regular: 170, giant: 220 },
          detailed: { regular: 220, giant: 270 },
        },
      },
      {
        id: "twentyfour",
        quantity: 24,
        label: "For 24 cookies",
        prices: {
          simple: { regular: 320, giant: 420 },
          detailed: { regular: 420, giant: 520 },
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
      { id: "regular", label: "Regular 70g" },
      { id: "giant", label: "Giant 100g" },
    ],
    variants: [
      { id: "butter", label: "Butter Cookies", image: "/ButterCookie.png" },
      { id: "chewy-choc-chip", label: "Chewy Choc Chip Cookies", image: "/chewyChoc.png" },
      { id: "red-velvet", label: "Red Velvet Cookies", image: "/redVelvet.png" },
      { id: "peanut-butter", label: "Peanut Butter Cookies", image: "/peanutButter.png" },
      { id: "salted-caramel", label: "Salted Caramel Cookies", image: "/saltedCaramel.png" },
    ],
    quantityTiers: [
      {
        id: "per-cookie",
        quantity: 1,
        label: "Per cookie",
        prices: {
          butter: { regular: 10, giant: 20 },
          "chewy-choc-chip": { regular: 15, giant: 25 },
          "red-velvet": { regular: 15, giant: 25 },
          "peanut-butter": { regular: 15, giant: 25 },
          "salted-caramel": { regular: 18, giant: 28 },
        },
      },
      {
        id: "six",
        quantity: 6,
        label: "For 6 cookies",
        prices: {
          butter: { regular: 55, giant: 115 },
          "chewy-choc-chip": { regular: 85, giant: 145 },
          "red-velvet": { regular: 85, giant: 145 },
          "peanut-butter": { regular: 85, giant: 145 },
          "salted-caramel": { regular: 105, giant: 165 },
        },
      },
      {
        id: "twelve",
        quantity: 12,
        label: "For 12 cookies",
        prices: {
          butter: { regular: 105, giant: 230 },
          "chewy-choc-chip": { regular: 165, giant: 290 },
          "red-velvet": { regular: 165, giant: 290 },
          "peanut-butter": { regular: 165, giant: 290 },
          "salted-caramel": { regular: 205, giant: 235 },
        },
      },
      {
        id: "twentyfour",
        quantity: 24,
        label: "For 24 cookies",
        prices: {
          butter: { regular: 200, giant: 450 },
          "chewy-choc-chip": { regular: 325, giant: 570 },
          "red-velvet": { regular: 325, giant: 570 },
          "peanut-butter": { regular: 325, giant: 570 },
          "salted-caramel": { regular: 405, giant: 640 },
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
      { id: "standard", label: "Regular" },
      { id: "gourmet", label: "Gourmet" },
    ],
    variants: [
      { id: "brownies", label: "Brownies", image: "/brownies.png" },
      { id: "blondies", label: "Blondies", image: "/blondies.png" },
      { id: "brownie-bites", label: "Brownie Bites", image: "/brownieBites.png" },
      { id: "blondie-bites", label: "Blondie Bites", image: "/blondieBites.png" },
      { id: "mixed-bites", label: "Mixed Bites", image: "/Mixed.png" },
    ],
    quantityTiers: [
      {
        id: "per-item",
        quantity: 1,
        label: "Per brownie",
        prices: {
          brownies: { standard: 25, gourmet: 35 },
          blondies: { standard: 25, gourmet: 35 },
          "brownie-bites": { standard: 20, gourmet: 30 },
          "blondie-bites": { standard: 20, gourmet: 30 },
          "mixed-bites": { standard: 20, gourmet: 30 },
        },
      },
      {
        id: "six",
        quantity: 6,
        label: "For 6 brownies",
        prices: {
          brownies: { standard: 145, gourmet: 205 },
          blondies: { standard: 145, gourmet: 205 },
        },
      },
      {
        id: "twelve",
        quantity: 12,
        label: "For 12 brownies",
        prices: {
          brownies: { standard: 285, gourmet: 405 },
          blondies: { standard: 285, gourmet: 405 },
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