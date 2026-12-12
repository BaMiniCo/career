# Public commits as agupta@meltano.com (Mar–Nov 2026)

Source: `git log --author=agupta@meltano.com` in 13 public repos, read 2026-12-12. 115 commits, about 70 excluding merges.
Not covered: private Meltano repos, Linear tickets (Linear not connected), commits under other emails.

## Timeline
| When | Repo | Ticket | What |
|---|---|---|---|
| Mar–Apr 2026 | tap-rakutenadvertising | — | Created tap; legacy XML endpoints needed the auth token as a query param; 9 fix PRs in 2 days on auth/params |
| Apr–May 2026 | meltano-state-backend-mssql | MEL-328 | Created SQL Server state backend; 21 unit tests; actions pinned to commit SHA |
| May 2026 | utility-powerbi (Matatika) | MEL-343, MEL-344 | Refresh `--wait`, status, history; fixed 202 Accepted + requestId from `Location` header; env-var config; retries; OAuth |
| May 2026 | tap-powerbi | MEL-344 | 16 streams (3 incremental), service-principal + delegated-user auth, opt-in `admin_mode` → `/admin/*` routes; schemas checked field by field with parity tests; OAuth refresh proxy |
| Jun–Jul 2026 | meltano-state-backend-clickhouse | MEL-508 | Created; fixed a lock double-acquisition race under concurrent contention; TTL + lock optimisation |
| Jun–Jul 2026 | target-clickhouse | MEL-508 | SSH tunnel (incl. native bulk-insert path), insert retry/backoff, byte-size batch cap, native JSON type, URL-encoded credentials, reserved-word quoting, TLS `verify` fix, keyless → MergeTree fix, auto-create |
| Jun–Jul 2026 | tap-zendesk | MEL-509 | Created; honour `Retry-After`; serialised CI matrix to stop rate-limit flakiness |
| Jul 2026 | tap-surveymonkey | MEL-523 | Created; recipient stream, pagination, flattened sub-streams |
| Aug–Oct 2026 | files-melty-ai | MEL-614, MEL-702 | KB cleanup; pipeline files typed INGESTION or WORKFLOW |
| Nov 2026 | meltano (docs) | — | Rewrote the Meltano Cloud docs for the new UI: new pages (Onboarding, Backfills, Run History, Tasks and Notifications), 301 redirects, merged AI diagnosis pages |

## Best interview stories (all public, safe to cite)
1. **TLS `verify=True` bug (target-clickhouse #8).** The URL builder sent `verify=True` as the string "True". The driver only special-cases "False"; `requests` then treated "True" as a CA-bundle *path* and crashed. That broke every HTTPS deploy to ClickHouse Cloud on the DDL path. Fix: omit the param when true, send "False" only to disable. Reproduced and verified against a real self-signed TLS ClickHouse.
2. **Keyless tables (target-clickhouse #9).** ReplacingMergeTree deduplicates by sort key; keyless streams collapsed to one row. Fix: fall back to plain MergeTree when a stream has no key.
3. **Lock race (state-backend-clickhouse #2).** Two writers could both acquire the lock under contention; closed the race in `acquire_lock`'s candidate-row insert. ⚠️ Recall the exact mechanism before using.
4. **Power BI 202 Accepted (utility-powerbi).** Upstream treated the success response (202) as failure and read a header Power BI never sends; fixed to read `requestId` from `Location`.
5. **Docs rewrite (meltano, Nov 2026).** Real stakeholder-facing documentation work: restructured docs to the new UI, with redirects so old links don't break.

## Corrections this gives profile.md
- Lock race is in the **ClickHouse** state backend; the resume's "race-free lock" is backed by a real fix.
- Docs rewrite is real documentation evidence for review/writing roles.

## ClickHouse state-backend lock (read from the code, 2026-12-12)
- ClickHouse has no UPDATE, no insert-conflict error, no transactions → **best-effort advisory lock** in a lock table (`ReplacingMergeTree(locked_at)`, TTL 5 min as a backstop).
- Acquire: check holder (`FINAL`); if held, delete locks older than 5 min and re-check; if free, insert a candidate row with a UUID `lock_id`; **settle 1 s**; read **all** candidate rows for that state id (no `FINAL`); **lowest `lock_id` wins**; loser deletes its own row and retries; give up after 30 s with `StateIDLockedError`. Release deletes only its own row (state id + lock id).
- Bug fixed: the old check verified right after insert with `FINAL`, which collapses by `locked_at`, not `lock_id`; two near-simultaneous acquirers each saw only their own row and both "won". **Reproduced: 5 processes racing, 3 of 3 runs had overlapping critical sections.**
- Test: real concurrent processes log enter/exit to an events table; assert no overlap.
- Limits: best-effort (depends on the settle window covering insert visibility); safe in practice because the platform runs one job per state id. Resume says "race-free" — say "closed the double-acquisition race" instead.
