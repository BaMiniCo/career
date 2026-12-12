# Mock: AI-native software engineer, paid expert panel

- **Date:** 2026-12 (approx.)
- **Type:** mock (AI voice, 15–20 min)
- **Result:** n/a

## Questions covered
1. Favourite model and why → Opus for deep RCA; Sonnet/Haiku for high-volume steps; Gemini (Antigravity) or Codex as a second opinion; multi-provider BYOK at 5X.
2. Tokens last month + subscriptions → personal: Claude Pro + Antigravity Pro; work: Claude Enterprise + Antigravity Pro. Token total not tracked; suggested "low hundreds of millions" (**estimate, not checked**).
3. How you run parallel agents → git worktree per agent, shared CLAUDE.md/skills, narrow brief, Linear ticket per task via MCP, subagents for read-only research, you are the merge point. Your addition: unique context ID per agent, logs routed to separate queues.
4. How you'd write an agent loop → own a plain loop; schema-checked tool calls; step/token/time/cost budgets; read vs write tools with approval gate; loop detection; context trimming and compaction; checkpoint per step with run ID; idempotency keys; retries + model fallback; traces + eval set; start with one agent.
5. Debugging the agent loop → trace back to the first bad decision; was the choice reasonable given what the model saw? → context / tool interface / model behavior; replay the step from a checkpoint, change one thing at a time.
6. A concrete case → see warning.
7–11. Current thread, hold-back vs PR criteria, the one layer that matters most (hard diff guardrails), a block example, a hold-back example, how the schema-diff rule works → see warning.

## ⚠️ Warning: stories that were invented for you
These answers were marked "illustrative" when drafted. They are **not** on your resume and **conflict** with what you told the Begun screens (every fix gets human review; shadow mode and auto-merge are not built):
- Expired OAuth token early in a long log, cut by tail-trimming → "trim by signal" fix.
- A code/data/config/infra classification step before the fix step.
- Hard diff guardrails that block PRs touching state, keys, merge logic.
- ClickHouse key-property change blocked by a guardrail.
- Zendesk string → string-or-object widening held back, then a schema-diff rule (widening vs narrowing + destination type check), rolled out in shadow mode.

If you built these, write them in `work/` and add them to the built column in `profile.md`. If not, use them only as "this is how I would design it". The guardrail **ideas** are strong; claiming them as shipped is the risk.

## Reusable design ideas (safe to say as design)
- Don't trust LLM self-reported confidence; use multi-run disagreement as the uncertainty signal.
- Deterministic guardrails on the diff come first, because tests can go green on a data-corrupting fix.
- Schema change direction: widening on non-key fields can be safe; narrowing, key, replication or state changes never auto-PR.
