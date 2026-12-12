# Mock: Engineering Leader & Architect (Begun-style AI voice, 15 min)

- **Date:** 2026-12-12
- **Type:** mock
- **Areas:** background, design decisions, reviewing others' design work, leading people, migrations, reviewing AI-written docs
- **Result:** in progress

## Run (user played the Begun bot)
1. Did you look at the role → lead with reviewing designs + owned decisions (token rollout, 5X migration, AI agent review).
2. Career walkthrough → frame each job by decision owned / people led; resume numbers exact.
3. Documents and audiences → design/plan docs first (5X plan, Entra ID plan, new-UI build plan, PR write-ups), customer docs + blog, KB for agents. User said "API specs… external platform clients": unsupported, don't repeat.
4. One document → 5X migration plan. **4/5.** Added real reason: AWS → GCP for cost and credits. Still no numbers.
5. Excellent vs correct → reader, decision, failure, checkable, real system; AI docs are correct but generic.
6. Industries/countries → bot recorded US/UK/**Australia/Middle East** and called you "Matt": correct both.
7. Start + hours → immediately, 10–15 h; bot wrote "morning slots": correct to evenings/weekends.
8. Preferred work → migration plans + system design docs; decks lowest (no slide evidence).
9. Deepest lately → state-in-target (same as platform screen).
10. First failure mode → silent missed rows; make the silent failure loud with the bookmark check.
11. Exact inputs of the check → bot assumed built; correct to design. State bookmark + catalog → `MAX(key)` in destination; normalise types; empty-destination alert; "not checkable" streams.
12. What it misses → late-arriving rows (bookmark ≤ max but gaps below). Lookback + reconciliation. Backup: hard deletes.
13. Lookback size → measured per stream (p99.9 + margin), short lookback each run + slower reconciliation, self-adjusting.
14. A year ago → vendors managed state, fixed window, trust the process → invariants + measurement.
15. What's next / first invariant → diagnoses must cite evidence from the same run (programmatic check).

## Patterns
- The bot kept turning design into "implemented" (Q11, Q13) and adding facts (countries, morning slots). Correct each in the first sentence.
- Strongest: invariant thinking, honest "proves half" limits, measurement over guesses.

## Close
- Bot: no client or task details before selection.
- You: love system design and migrations; "I always keep a runbook for different scenarios" (⚠️ new claim, no runbook evidence yet); API correctness is core; "good with anything".
