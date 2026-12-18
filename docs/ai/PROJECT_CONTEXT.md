# tcorpshub project context

Tcorps Hub web development portfolio and collaboration site.

- **Working directory** `/home/datatech/GitHub/tcorpshub/`. Relevant paths include `app/`, `public/`, `README.md`.
- **Architecture and data** Next.js, frontend UI and Stripe client dependencies. No database identified in the root manifest.
- **Services and deployment** Vercel project tcorpshub.
- **Domain** www.tcorpshub.com.
- **Tests** `npm run lint`, `npm run build`.
- **Backup coverage** GitHub source-tree backup. External provider data requires its own recovery evidence.
- **Payment contract** `app/components/client/PaymentClient.tsx` converts USD dollars to integer cents once; `app/api/create-payment-intent/route.ts` accepts `amountCents`, validates the existing $5–$2,005 range and Stripe USD integer bounds, then passes cents unchanged to Stripe. `payment-intent.test.mjs` uses a mock creator and makes no provider request.
- **Security boundary** Stripe secret remains server-side. The amount is still browser-selected and PaymentIntent success is shown in the client; there is no verified server order/invoice binding, webhook ledger or reconciliation. Contact integration needs separate server configuration.
- **Pending** Confirm off-repository payment data and recovery ownership; establish authoritative payment binding and provider-confirmed settlement before treating client success as project payment.
