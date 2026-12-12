# Answer bank

Best answers to repeat questions. Each answer uses only real experience from `profile.md`.
Full drafts are in the interview files. These are the short spoken versions.

## 5+ years as senior/staff?
**Asked at:** Begun screens 1 and 2
8+ years, all at tech companies. "Senior" title since Mar 2026 at Meltano. Senior scope since 2021: led a pod of 4 at Blinkit (20 warehouses, ~600 dark stores, ~4,000 trips/day); top contributor and RAG service owner at 5X. About 5y9m senior scope, under a year by title. **Always give this same answer.**

## Hard architecture trade-off
**Asked at:** Begun screens 1 and 2
Self-healing agent: auto-apply vs PR + human review. Chose review; won back speed with parallel, cached context prep and the 200K-token overflow fix. Days → under 1 hour. Second trade-off: per-pipeline context buckets + per-run lock after the swarm → slower during mass failures, but correct.

## What did the agent swarm teach you / mistakes juniors make
**Asked at:** Begun generalist
State keyed too broadly; non-idempotent triggers; no fan-out cap; locks with no lease; diagnosing 92 correlated failures one by one instead of grouping; trusting model output; measuring PRs opened, not merged.

## Review an API spec
**Asked at:** Begun generalist
Scope → data model (stable IDs, exact types) → methods + idempotency → auth (refresh, per-tenant) → pagination + incremental sync (updated-since, ordering, deletes) → errors (retryable vs not) → rate limits + Retry-After → async/webhooks → versioning → NFRs → examples/OpenAPI. Expertise = failure-first, imagine the client, think about time, rank feedback.

## Hard algorithm you solved
**Asked at:** Begun screen 2
USGS tap: `/count` first, split window in half until each < 20,000 rows; skip empty windows. API can't sort by `updated`, so state advances only after a full run. Duplicates are visible and fixable; missed events are silent. Say what Codex wrote and what you designed.

## Fail open or fail closed?
**Asked at:** Begun deep dive
Fail closed. Missing PR = manual fix, as before the agent. PR on the wrong pipeline = changes something that wasn't broken.

## How do you measure diagnosis accuracy?
**Asked at:** Begun deep dive, generalist
Today: proxies (merge, next run, repeat failure). Merged fix ≠ confirmed cause. Plan: two yes/no reviewer labels (cause correct? fix addresses it?), golden set replayed on every prompt/model change, accuracy per failure type, two-reviewer agreement, shadow mode, gate on the lower confidence bound of precision.

## When is a connector "done"?
**Asked at:** Domain Expert Interview
Row counts reconcile with the source; incremental sync resumes from saved state; token refresh works after expiry; 429s and retries handled; logs and alerts on failed syncs; runbook written. Then customer sign-off.

## Review a colleague's plan
**Asked at:** Domain Expert Interview
One or two strengths → top 2–3 gaps, each with why and a fix → one question back ("What's the rollback plan?").

## Deadline moved up 2 weeks
**Asked at:** Domain Expert Interview
Cut scope, not quality. Core streams first, short UAT on those, defer nice-to-haves (e.g. one-click OAuth), parallelise, write down each cut, offer a phased release early.
