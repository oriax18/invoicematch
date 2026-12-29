# Codex Evidence Pack

## Project and provenance
InvoiceMatch is a new, independent demo that explores matching checkout and invoice totals. It uses fictional catalog data only. Public source and commit history: https://github.com/oriax18/invoicematch. No hosted URL is configured.

## Lifecycle stages
- **Understand:** framed the customer problem as a mismatch between checkout and invoice values.
- **Plan:** defined HSN GST slab, coupon-before-tax, rounding, validation, and shared-result acceptance criteria.
- **Build:** created a Node HTTP preview server, in-memory calculator, browser UI, and synthetic catalog.
- **Test:** five node:test cases cover 5%, 12%, 18%, SAVE10, its ₹150 cap, invalid inputs, and equal checkout/invoice results.
- **Review:** an HTTP smoke check found an odd-cent CGST/SGST split; the helper was corrected and tests assert it. Static file access is allowlisted and the server binds to loopback.
- **Document:** README, AGENTS.md, lifecycle record, and this pack explain use and scope.
- **Ship:** public source is at the repository link above. Run npm test && npm start and open http://localhost:3000 for a runnable release.
- **Automate:** GitHub Actions runs npm test on pushes and pull requests.

## Tools, model, and limits
Work began 2026-12-29 UTC. The active Codex environment identified GPT-6. No model switch or subagent delegation occurred. Capabilities used: repository inspection and editing, terminal commands, Node tests and syntax checks, local HTTP smoke check, local Git, and GitHub web UI to create the public repository and commit files. Git CLI push was unavailable; public commit history was created through GitHub's editor. Exact per-message timestamps, token counts, and effort values are unavailable and not estimated. This is an evidence summary, not an export of every chat turn or hidden reasoning.
