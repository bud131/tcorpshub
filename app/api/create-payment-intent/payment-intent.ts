// The request and Stripe amount are integer USD cents; only the browser converts dollars.
export function usdDollarsToCents(dollars: number): number {
  return Math.round(dollars * 100);
}

export async function createUsdPaymentIntent<T>(
  amountCents: number,
  create: (params: { amount: number; currency: "usd"; automatic_payment_methods: { enabled: true } }) => Promise<T>,
): Promise<T> {
  if (!isValidUsdCents(amountCents)) {
    throw new RangeError("Invalid USD cents amount");
  }
  return create({
    amount: amountCents,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
  });
}

export function isValidUsdCents(value: unknown): value is number {
  // Keep the existing $5–$2005 input range within Stripe's USD 50–99,999,999 cent bounds.
  return typeof value === "number" && Number.isSafeInteger(value)
    && value >= 500 && value <= 200_500
    && value >= 50 && value <= 99_999_999;
}
