# Project Lifecycle

## Understand
Retail checkout and printable invoice totals can disagree when separate code paths recalculate discounts or GST. InvoiceMatch demonstrates one shared calculation with fictional products and no customer data.

## Plan
Acceptance criteria: use HSN to select the configured 5%, 12%, or 18% slab; apply validated coupon rules before GST; round line tax consistently; use the same result for the invoice preview and checkout; reject invalid inputs; keep the demo runnable without third-party packages.

## Build
`lib/calculator.js` owns the in-memory catalog, coupon rules, validation, and totals. `server.js` serves the browser and preview API. `public/` renders a cart and invoice preview.

## Test
Run `npm test`. The built-in Node test runner covers tax slabs, proportionally allocated SAVE10, its ₹150 cap, invalid input, and equal invoice-ready and checkout results.

## Review
The catalog is server-owned, inputs are checked, static paths are allowlisted, and the HTTP server binds to loopback. An HTTP smoke check caught an odd-cent CGST/SGST split; the helper was corrected and the split is asserted in the tests. This remains a demonstration, not production tax software.

## Document
See `README.md` for setup and `AGENTS.md` for contributor guidance.

## Ship
Runnable locally with `npm test && npm start`; open `http://localhost:3000`. Public source: [oriax18/invoicematch](https://github.com/oriax18/invoicematch). No hosted demo is configured; use the local release instructions.

## Automate
GitHub Actions runs the test suite on pushes and pull requests using Node 20.

## Challenge timing
Work began 2026-12-29 UTC. The challenge organizer must verify that date falls inside the participant's one-month window.
