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

## Code, schema and docs disagree on a default
**Asked at:** Micro1 (Zara)
Code tells me what's true now; git history, tests, changelog and the owner tell me what's intended; upstream API limits and safety break ties; user impact decides how to fix. Then make the schema the one source and generate the doc from it.

## Labels: intent vs background; guideline changes
**Asked at:** Micro1 (Zara)
Intent = the action someone must take (removal test). Implied requests count; don't invent a remedy. Guideline change: diff it, sort clarifications from rule changes, filter affected labels, sample before relabeling. A "clarification" that would flip any past label is substantive.

## Roll back or keep investigating?
**Asked at:** Micro1 (Zara)
Restore first. Roll back if a recent change matches the timing and rollback is safe. Irreversible migration: protect data (pause writes, snapshot) → does old code run on the new schema? → code-only rollback, else roll forward with a flag or hotfix → backup restore last. Time-box, save evidence, communicate, write the runbook.

## How would you write an agent loop?
**Asked at:** AI-native SWE mock
A plain loop you own. Schema-checked tool calls; step, token, time and cost budgets; read tools free, write tools behind approval; loop detection; trim and compact context, stable prefix for caching; checkpoint each step under a run ID; idempotency keys on side effects; retries + model fallback; full traces; eval set from real cases. One agent first.

## Debug a bug in the agent loop
**Asked at:** AI-native SWE mock
Trace back to the first bad decision. Given what the model saw, was it reasonable? Wrong input → context. Bad call or confusing tool result → tool interface (run the tool alone). Right input, bad choice → model (replay several times, try a stronger model). Replay from checkpoint, change one thing at a time, add the case to the eval set.

## Deadline moved up 2 weeks
**Asked at:** Domain Expert Interview
Cut scope, not quality. Core streams first, short UAT on those, defer nice-to-haves (e.g. one-click OAuth), parallelise, write down each cut, offer a phased release early.

## Retries vs real regressions in integration tests
**Asked at:** Coding/DSA/testing mock
Retry only an allowlist of transient errors (429, 5xx, timeouts, resets), bounded, with backoff. Never retry assertions, row counts, schema or auth errors. Report "passed after retry" separately. Pre-flight health check → "blocked", not fail. Check the data after a retry (duplicates). Track retry rates; quarantine with owner + expiry. Real case: serialized Zendesk CI to remove the cause.

## Was the AI diagnosis right, or just plausible?
**Asked at:** Coding/DSA/testing mock
Injected failure = known cause = ground truth. Built: forced-failure SIT, human review of every fix. Next: structured expected answer (category, component, cited log line), decoy cases, negative cases, labelled set, then measure precision. Say built vs next clearly.

## A problem AI couldn't solve alone
**Asked at:** Coding/DSA/testing mock
ClickHouse lock race: cause hidden in DB behaviour (FINAL by time), timing-only, AI can't run real processes. I built the 5-process repro (3/3 overlapped); AI helped with the fix after. Use only if AI was really tried.
