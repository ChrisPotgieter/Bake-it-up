const ORDER_API_URL =
  process.env.NEXT_PUBLIC_ORDER_API_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://127.0.0.1:8787/api/orders"
    : "/api/orders");

export type OrderApiResult = {
  orderRef: string;
  customerEmailSent: boolean;
};

export async function submitOrderRequest(body: unknown): Promise<OrderApiResult> {
  let response: Response;

  try {
    response = await fetch(ORDER_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "Could not reach the order email service. Please try again in a moment."
    );
  }

  let data: {
    ok?: boolean;
    error?: string;
    orderRef?: string;
    customerEmailSent?: boolean;
  } = {};

  try {
    data = await response.json();
  } catch {
    throw new Error("Something went wrong sending your order. Please try again.");
  }

  if (!response.ok || !data.ok || !data.orderRef) {
    throw new Error(
      data.error || "Something went wrong sending your order. Please try again."
    );
  }

  return {
    orderRef: data.orderRef,
    customerEmailSent: Boolean(data.customerEmailSent),
  };
}
