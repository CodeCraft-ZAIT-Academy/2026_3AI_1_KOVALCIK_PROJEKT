---
tags: [project, decisions]
created: 2026-12-04
---

# Decisions

Log of project decisions. New entries use [[Template - Decision]].

## D-001 — Angular for the frontend (2026-12-04)
- **Decision:** Angular with standalone components, plain CSS, no SSR, no router for now.
- **Why:** assignment stack; keep the start minimal. Routing can be added in [[Roadmap|M1]].
- **See:** [[Frontend]]

## D-002 — Vault in the same repo (2026-12-04)
- **Decision:** Obsidian vault lives in `vault/` next to the Angular app.
- **Why:** documentation is versioned together with the code.

## D-003 — No secrets in git (2026-12-04)
- **Decision:** API keys only in local `.env` files, which are git-ignored.
- **See:** [[Secrets Policy]]
