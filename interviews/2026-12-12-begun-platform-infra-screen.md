# Begun: Platform & Infrastructure Engineer ($150–175/hr)

- **Date:** 2026-12-12
- **Type:** contract (practice run of the screen)
- **Role:** review AI-written design docs, migration plans, runbooks
- **Result:** pending

## Q1. Walk me through your career
- **Score:** 3/5
- **Worked:** platform keywords at every job; clear time order; strong close.
- **Marked down:** numbers and scope changed from the resume (see below); breach story unclear and maybe confidential; "Redis distributed logs" (should be locks).

| Said | Resume says |
|---|---|
| Led multiple teams | Led a pod of 4 |
| 5,000–10,000 truck trips | About 4,000 truck trips a day |
| Lead of the core platform (5X) | Top contributor to the core platform |
| Moved to GKE from AWS | Moved production onto GKE (source cloud not stated) |
| Airbyte migration for multiple clients | One enterprise data platform |

New, not on resume (confirm): Minikube deploy previews at Blinkit; live breach containment at Meltano.

## Q2. What technical documents, and for whom
- Model answer given (engineers, customers, AI agents). Not scored.

## Q3. One document you know well
- **Score:** 4/5 content, 3/5 delivery
- **Worked:** real migration, you wrote the plan; pilot, pre-flight, per-step rollback, parallel run, data checks, Terraform drift.
- **Marked down:** no numbers; long and unordered; "we" vs "I" unclear; "cool-down period" and the drift point unclear.

## Q4. What made the doc excellent, not just accurate + one real moment
- Answer: written for the person running it (exact commands, pre-flight, per-step rollback, pilot). Moment: Terraform plan not clean → stop rule held, no apply. Not scored.
- Added to Q2: many Meltano blog posts for customers and general readers.

## Q5–Q7. Industries/countries, start date + hours, catch-up
- Bot recorded UK/US/India. Start immediately, 10–15 h/week, evenings and weekends.

## Q8. Most active technical problem now
- **Score:** 4/5 content, 3/5 delivery
- **Worked:** real, current, deep Singer knowledge; clear goal (state lives with the data, easy rollback, time travel).
- **Marked down:** ~3 min, many "so what happens"; didn't say the core insight (data + state committed together can't drift); no unsolved part named; "single HDK"; "deduplication" said for duplication.
- Saved: `work/state-with-data-in-target.md`

## Q9. Current pain + what success looks like
- **Score:** 4/5 content, 3/5 delivery
- **Worked:** clear failure modes (manual remap, duplicates, silent missed rows, full resync) and measurable success (bookmark = max replication key in destination, checked each run).
- **Marked down:** read the drafted script almost word for word (sounds flat, AI may flag it); Snowpipe Streaming point opened the answer but was off-topic and never finished ("First is…" with no second); strong opener ("customers wouldn't even know") not linked to silent missed rows.
- New fact: Snowflake target offers a load-method dropdown including Snowpipe Streaming, to cut customer compute cost. ⚠️ confirm your part.

## Q10–Q13. Atomic move sequence, Snowflake snapshot binding, a year ago vs now, what's next
- Design answers given: data + state in one transaction, merge by PK from an inclusive bookmark; lock and drain → clone schema AT(TIMESTAMP / STATEMENT) → validate → switch → resume; across accounts the lock is the whole guarantee.
- Growth: "state is metadata, trust the process" → "state is part of correctness, prove invariants". Next: the same move for agent diagnoses.
- ⚠️ All of this is design or in progress, not built. Keep saying so.

## Overall
- **Strongest:** 5X control-plane migration (real, you wrote the plan), Terraform stop rule, state-in-target problem.
- **Fix first:** numbers drifting from the resume; reading scripts word for word; long answers; "Singer SDK" pronunciation.
- **Before the real 15-min AI interview:** fill the numbers in `work/5x-control-plane-migration.md`, list 2–3 blog titles, confirm the Meltano outside-work and IP rules.

## Close
- Bot: no timeline; team reviews and emails if matched. Outside-work policy: ask support@begun.com.
