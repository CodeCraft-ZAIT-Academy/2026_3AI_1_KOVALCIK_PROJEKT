---
tags: [payments]
created: 2026-12-04
---

# Payments Overview

> [!warning] Test mode only
> This is a school project. Only sandbox / test mode is used. No real payments, no real keys in the repo.

## Gateway candidates
| Gateway | Test mode | Notes |
|---|---|---|
| Stripe | yes | Checkout Sessions, test cards → [[Stripe Test Mode]] |
| PayPal | yes (Sandbox) | sandbox accounts |
| GoPay / Comgate | yes | local payment gateways (SK/CZ) |

Choice goes to [[Decisions]]. Key handling: [[Secrets Policy]].
Related: [[Backend]]
