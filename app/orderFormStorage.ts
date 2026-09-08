const STORAGE_KEY = "bakery-order-draft";

export type OrderFormDraft = {
  categoryId: string;
  tierId: string;
  variantId: string;
  sizeId: string;
  designNote: string;
  deliveryType: "delivery" | "pickup";
  cart: any[]; // matches your CartLine[]
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  street: string;
  suburb: string;
  city: string;
  postalCode: string;
  deliveryInstructions: string;
  deliveryDate: string;
  deliveryTime: string;
  note: string;
};

export const saveOrderDraft = (draft: OrderFormDraft) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch (err) {
    console.error("Failed to save order draft:", err);
  }
};

export const loadOrderDraft = (): OrderFormDraft | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.error("Failed to load order draft:", err);
    return null;
  }
};

export const clearOrderDraft = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("Failed to clear order draft:", err);
  }
};