---
tags: [payments, stripe]
created: 2026-12-04
---

# Stripe Test Mode

- Use only **test** keys (`pk_test_...`, `sk_test_...`) — values are **never** written here or in the code.
- Publishable key → frontend environment config, secret key → backend `.env` only.
- Test card numbers: see the official Stripe testing docs.
- Webhooks: local testing with Stripe CLI.

See [[Secrets Policy]] · [[Payments Overview]]
