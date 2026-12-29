# Project Lifecycle

## Understand

Small retailers need the invoice to agree with the total calculated at checkout. A discrepancy can confuse customers and require manual reconciliation. This demo focuses on shared calculation behavior and uses only fictional catalog data.

## Plan

Acceptance criteria:

1. HSN maps to the configured 5%, 12%, or 18% GST slab.
2. Valid coupon discounts honor minimum order and maximum discount rules and reduce taxable value before GST.
3. Each line's GST is rounded consistently; invoice figures are the same figures returned for checkout.
4. Invalid product IDs, quantities, and coupon codes receive clear errors.
5. A user can try the flow in a browser; tests run with Node's built-in tools and no dependencies.

Implementation plan: put catalog, coupon rules, validation, and money math in `lib/calculator.js`; expose a small preview endpoint from `server.js`; make the browser render the endpoint result; cover rules with `node:test`; document and automate the checks.

## Build

Implemented a localhost demo with an in-memory synthetic catalog, a single calculator for line and invoice totals, and a browser cart/preview.

## Test

Run `npm test`. Tests exercise slab selection, pre-tax discount allocation, SAVE10 cap/minimum, invalid inputs, and equality between invoice and checkout totals.

## Review

Review focus: pricing is computed in one module; product price and HSN come from the server catalog; quantity and coupon inputs are validated; static paths are constrained to `public/`; there is no persistence or personal data. An HTTP smoke check caught an odd-cent CGST/SGST split caused by floating-point rounding; the helper was corrected and the split is now asserted in tests.

## Document

Setup, architecture, limitations, and contributor instructions are in `README.md` and `AGENTS.md`.

## Ship

Runnable release path: `npm test`, then `npm start`, then open `http://localhost:3000`. A public URL requires a selected hosting provider and GitHub repository; this checkout has no such connection configured.

## Automate

`.github/workflows/ci.yml` runs `npm test` on pushes and pull requests.

## Challenge timing

Codex-assisted work on this new project began 2026-12-29 UTC. The challenge organizer must determine whether that timestamp is inside the participant's one-month window.
