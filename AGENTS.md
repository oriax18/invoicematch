# Repository Guidelines

## Project Structure

`server.js` serves the browser app and the JSON preview endpoint. Shared HSN, coupon, validation, and money calculations belong in `lib/calculator.js`. Browser files live in `public/`; built-in Node tests live in `test/`. Project stages and evidence are in `docs/`.

## Commands

- `npm test` runs all tests with Node's built-in test runner.
- `npm start` starts the local demo on port 3000; set `PORT` to override it.

No install step or third-party dependencies are required. Do not add dependencies for calculations or tests without a clear need.

## Style and Changes

Use CommonJS, two-space indentation, semicolons, and descriptive lower-camel-case function names. Keep the calculator as the one source of pricing truth; the browser should render API results instead of recalculating totals. Keep fixtures synthetic and avoid storing real customer or payment information.

## Testing and Review

Add `node:test` cases for normal and boundary behavior when changing pricing, GST, coupons, or validation. Cover HSN slabs, invalid items, minimum orders, discount caps, rounding, and checkout/invoice consistency. Run `npm test` before submitting. Review server inputs and filesystem path handling for unsafe behavior.

## Pull Requests and Security

Use concise imperative commit subjects. Explain behavior changes and verification in pull requests. Keep the demo local by default; do not add credentials, real customer data, or deployment secrets. GitHub Actions runs the test suite on pushes and pull requests.
