import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createUsdPaymentIntent, isValidUsdCents } from "./payment-intent";

export async function POST(req: Request) {
  let amountCents: unknown;
  try {
    const body = await req.json();
    amountCents = body?.amountCents;
  } catch {
    return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
  }

  if (!isValidUsdCents(amountCents)) {
    return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2024-04-10" as Stripe.LatestApiVersion,
    } as Stripe.StripeConfig);
    const paymentIntent = await createUsdPaymentIntent(amountCents, (params) => stripe.paymentIntents.create(params));

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("PaymentIntent Error:", error);
    return NextResponse.json({ error: "Payment creation failed" }, { status: 500 });
  }
}
