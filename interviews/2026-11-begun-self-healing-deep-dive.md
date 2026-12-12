# Begun Assistant: self-healing pipelines deep dive

- **Date:** 2026-11 (approx.)
- **Type:** contract (follow-up session)
- **Platform:** Begun Assistant (AI voice screener)
- **Result:** pending

## Questions covered
1. How the loop works + what review catches → corrected bot: speed comes from the agent, review is the safety step.
2. Guardrail after the swarm → per-pipeline context buckets + per-run lock.
3. Context leak vs wrong mapping?
4. Run ID missing or wrong → fail closed, no PR, flag for manual review.
5. Next lever → reviewer labels on each diagnosis.
6. Hardest part of consistent labeling → middle label drift, outcome bias.
7. One fix for middle-label drift → replace 3 labels with 2 yes/no questions (cause correct? fix addresses cause?).
8. Gates to leave shadow mode → per type: volume, reviewer agreement, precision, zero severe errors, recent window.
9. Smallest tightening → gate on the lower confidence bound (Wilson) of shadow precision.

## What went well
- Very strong evaluation thinking. Fits AI-training roles directly.

## Gaps found
- Must keep a clear built vs planned list (see `profile.md`).
- Leak vs mapping answer: confirm what really happened.
