---
tags: [payments, security]
created: 2026-12-04
---

# Secrets Policy

1. No API keys, passwords or tokens in git — not in code, not in this vault.
2. Local secrets go to `.env` (git-ignored, see root `.gitignore`).
3. Commit a `.env.example` with empty placeholders only.
4. If a secret is committed by mistake: rotate the key immediately, then clean history.

Related: [[Payments Overview]] · [[Hosting]] · [[Decisions]]
