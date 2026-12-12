# Begun Assistant: AI model training (coding tasks) — screen 1

- **Date:** 2026-11 (approx.)
- **Type:** contract
- **Role:** train and refine a foundational model on real software tasks
- **Platform:** Begun Assistant (AI voice screener)
- **Result:** pending

## Questions covered
1. Fit for the role → led with agent work (self-healing pipelines, Codex-built tap), then reliability fixes.
2. 5+ years as senior/staff? → honest split: ~9 months by title, ~5y9m senior scope (Blinkit pod lead, 5X service owner).
3. System design / algorithms / architecture → strong on design; algorithms framed as applied.
4. Hard architecture trade-off → self-healing agent: auto-apply vs PR + human review.
5. What you enjoy → agents doing real work, correct data systems, testing.
6. Agent steps, failure → PR.
7. Specific incident → **agent swarm**: 92 pipelines failed, thousands of agent runs, context mixed, RCA hallucinated.
8. Isolation fix → per-pipeline context buckets + per-run lock. Verified by replay / fewer rejected PRs (confirm).
9. Trade-off of isolation → slower diagnosis during mass failures.

## What went well
- Real incident with a real fix. Strongest story so far.
- Honest answer on title years.

## Gaps found
- Bot summaries turned options into "built" features (prompt echo, run-ID cache keys, concurrency cap, sandbox). Must correct every time.
- Incident details (why the swarm started, how the fix was verified) not written down.
