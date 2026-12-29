# InvoiceMatch

InvoiceMatch is a small POS invoice calculator demo for one practical problem: the printed invoice should show the same HSN GST slabs, coupon discount, GST, and total that checkout charged. It uses synthetic products only and has no database or customer records.

## Run it

Requires Node.js 18 or newer; no third-party packages are needed.

```sh
npm test
npm start
```

Open <http://localhost:3000>. To use another port, set `PORT`, for example `PORT=3400 npm start`.

## How it works

`lib/calculator.js` is the single source for checkout and invoice figures. The server resolves product IDs and prices from its in-memory demo catalog before calculating a preview. Cart discounts are capped and spread proportionally across lines before GST is rounded per line. The browser displays the returned subtotal, discount, GST split, and total.

## Project contents

- `server.js` — built-in Node HTTP server and static/API routes.
- `lib/calculator.js` — catalog, coupon validation, and shared pricing logic.
- `public/` — browser demo.
- `test/` — Node built-in test suite.
- `docs/lifecycle.md` — challenge stages and acceptance criteria.
- `docs/evidence-pack.md` — work stages, checks, model/capability record, and evidence limits.

## Security and scope

All demo products are fictional. The server binds to localhost by default and does not persist orders. This is a runnable demonstration, not tax advice or production billing software.
