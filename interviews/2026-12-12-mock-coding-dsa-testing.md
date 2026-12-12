# Mock: Experience, strongest language, DSA, testing (AI interview format)

- **Date:** 2026-12-12
- **Type:** mock
- **Topics:** candidate's experience; strongest coding language; algorithms and data structures; software testing; custom job questions
- **Result:** done. Model answers only; my spoken answers were not recorded

## Questions and key points

| # | Question | Key points of the model answer | Flag |
|---|---|---|---|
| 1 | Most challenging project | ClickHouse state backend lock | — |
| 2 | What sync mechanism stops two writers taking the lock? | Candidate row + UUID, 1 s settle, lowest lock_id wins (read without FINAL), loser deletes and retries, 30 s timeout, 5 min stale cleanup + TTL. Bug: FINAL resolves by time → double acquisition; 5 processes, 3/3 runs overlapped | Resume says "race-free"; code says "best-effort" |
| 3 | Strongest language? | Bot moved to **Java** | Python is strongest on paper. Say Python first next time |
| 4 | `==` vs `equals()` | Reference vs logical equality; string interning; Integer cache −128..127; override hashCode too; `Objects.equals` | — |
| 5 | Same hashCode, unequal keys in HashMap | Collision: same bucket, both kept; list → tree at 8 (table ≥ 64), back at 6 | — |
| 6 | Change a key's hash field after insert | Entry stuck in the old bucket: get null, put duplicates, remove fails (leak), iteration still shows it. Use immutable keys; remove → change → insert again | — |
| 7 | Favourite Java container | HashMap: lookup by key, `computeIfAbsent`/`merge`; choose by access pattern | — |
| 8 | HashMap vs ArrayList for lookup by ID | O(1) by key vs O(n) scan; build the map once for many lookups; binary search if sorted | — |
| 9 | ArrayList over capacity (garbled) | New array ~1.5×, `Arrays.copyOf`, amortized O(1); default 10, lazy; `ensureCapacity`, `trimToSize` | Ask to repeat garbled questions |
| 10 | A testing framework you built | meltano-sit: runners per connector, one source × 7 destinations, forced-failure test for AI diagnosis, health tests on a deployed env | ⚠️ Need real flakiness fixes + one caught bug |
| 11 | Regressions vs transient failures without hiding defects | Retry only an allowlist (429, 5xx, timeouts), bounded; "passed after retry" visible; "blocked" status; check data after a retry. Real case: serialized Zendesk CI | ⚠️ Classification is a template, not known as built |
| 12 | Did the AI diagnosis find the actual cause? | Injected failure = ground truth. Built: forced-failure test, human review of every fix. Next: structured expected answers, decoy and negative cases, labelled set | ⚠️ Check what the SIT test really asserts. Don't say golden set is built |
| 13 | A problem AI couldn't solve alone | Lock race: hidden DB behaviour, timing-only, AI can't run real processes. I built the repro; AI helped after | ⚠️ Use only if AI was really tried on it |
| 14 | PEP that removed `imghdr` and `cgi` (garbled) | PEP 594; deprecated 3.11, removed 3.13; replacements | — |
| 15 | V8 baseline compiler | Sparkplug (Ignition → Sparkplug → Maglev → TurboFan) | — |

## What went well
- The testing questions followed my real lock test. Real code beats a general answer.

## Gaps found
- Strongest language is unclear (Java vs Python).
- SIT framework details unknown: flakiness fixes, bugs caught, what the diagnosis test asserts.
- Garbled voice questions: confirm before answering.

## Next steps
- Read the meltano-sit commits marked "flaky"/"fix" and write `work/sit-suite.md`.
- Fix "race-free" on the resume.
