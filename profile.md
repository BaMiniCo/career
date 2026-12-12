# Profile (baseline)

Source: resume in github.com/BaMiniCo/portfolio, 2026 version.

**Headline:** Senior Backend Engineer, 8+ years. Data platforms, data integrations, applied AI.

| Area | Strong evidence |
|---|---|
| Java / Spring Boot | 5X core platform, Blinkit dark-store system, Meltano Cloud ingestion |
| Python | 6 Singer taps / state backends, FastAPI at Blinkit, personal projects |
| Data integration | Meltano, Singer SDK, dbt, Fivetran, Airbyte, CDC, Kafka |
| Databases | PostgreSQL, SQL Server, ClickHouse, Redis, Qdrant, Snowflake, BigQuery |
| Applied AI | RAG service at 5X, self-healing pipelines at Meltano, MCP tools |
| Cloud / infra | GKE, EKS, ECS, Terraform, Helm, multi-cloud data planes |
| Leadership | Led a pod of 4 at Blinkit (middle-mile tracking) |

## Signature stories (for behavioral rounds)

1. **Self-healing pipelines (Meltano):** fix time from days to under 1 hour; helped win $200K+/yr accounts.
2. **RAG analytics service (5X):** owned end to end; BYOK, reranking, RBAC.
3. **Middle-mile tracking (Blinkit):** 20 warehouses, ~600 dark stores, ~4,000 truck trips/day.
4. **Keyless tables bug (target-clickhouse):** tables collapsed to one row; found and fixed.
5. **200K-token context overflow (Meltano):** found and fixed in the AI diagnosis flow.

## Stated in interviews, not on the resume (confirm, then add to resume)

- Business Central connector for Britannia Bank: Entra ID OAuth app, one-click "Connect with Microsoft", built in 3 days.
- Kafka, Celery and Temporal for async work (Meltano, Blinkit).
- React full-time recently: the new React/TypeScript UI at Meltano, Nov–Dec 2026 (see `work/meltano-private-repos.md`).
- Agent swarm incident: 92 pipelines failed, thousands of agent runs, context mixed between pipelines.

## Self-healing pipelines: built vs planned

| Built (as you stated) | Planned (design only) |
|---|---|
| Monitoring agent: diagnose with Claude, write fix, open PR | Reviewer labels on each diagnosis |
| Human review on every fix | Golden set of past failures, replayed |
| Diagnosis in app + alert email | Shadow mode → auto-merge per failure type |
| Parallel, cached context prep; 200K overflow fix | Gates: agreement, precision lower bound |
| Per-pipeline context buckets + per-run lock | Sandbox replay, data checks |
| ⚠️ Fail closed on run-ID mismatch (confirm) | |
| Reuse one diagnosis per plugin + exact error (MEL-852) | |
| Pause diagnostics on a dead Claude key, notify members (MEL-852) | |

## Other facts stated in interviews

- 5X infra migration (see `work/5x-control-plane-migration.md`): documented all infra, moved manual work to Terraform, wrote the phased plan with per-step rollback. 5X acquired by Meltano ⚠️ confirm public.

- Blog posts for Meltano (meltano.com/blog), for customers and general readers: data and software engineering topics. ⚠️ Titles and count not yet listed.
- Snowflake target: load-method option for Snowpipe Streaming to lower customer compute cost; ideas built for one customer rolled out to all. ⚠️ confirm your part.
- Languages: Hindi (native), English (professional), Odia (read, write, speak).
- AI tools: personal Claude Pro + Antigravity Pro; work Claude Enterprise + Antigravity Pro. Token totals not tracked yet.
- Parallel agents: git worktree per agent, unique context ID per agent, logs routed to separate queues.

## Positioning

Back-end-heavy full-stack engineer. For full-stack roles, say "I own features end to end, from database to React UI". Do not say "UI is my lowest preference" there.
