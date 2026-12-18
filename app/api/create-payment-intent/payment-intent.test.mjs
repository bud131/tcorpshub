import assert from "node:assert/strict";
import { test } from "node:test";
import { createUsdPaymentIntent, isValidUsdCents, usdDollarsToCents } from "./payment-intent.ts";

test("USD dollars convert once to Stripe cents", async () => {
  for (const [dollars, cents] of [[10, 1000], [10.25, 1025], [5.01, 501]]) {
    let calls = 0;
    const result = await createUsdPaymentIntent(usdDollarsToCents(dollars), async (params) => {
      calls++;
      assert.deepEqual(params, { amount: cents, currency: "usd", automatic_payment_methods: { enabled: true } });
      return { client_secret: "mock_only" };
    });
    assert.deepEqual(result, { client_secret: "mock_only" });
    assert.equal(calls, 1);
  }
});

test("malformed and out-of-bounds amounts never call Stripe", async () => {
  for (const amount of [undefined, null, "1000", 0, -1, 49, 50, 499, 500.5, 1000.1, 200_501, NaN, Infinity, 100_000_000, Number.MAX_SAFE_INTEGER, {}, []]) {
    assert.equal(isValidUsdCents(amount), false);
    let called = false;
    await assert.rejects(createUsdPaymentIntent(amount, async () => {
      called = true;
      return {};
    }), RangeError);
    assert.equal(called, false);
  }
  assert.equal(isValidUsdCents(500), true);
  assert.equal(isValidUsdCents(200_500), true);
});
