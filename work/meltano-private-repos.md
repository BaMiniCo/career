# Meltano private repos: your work (summary only)

Source: commit logs you exported, 2026-12-12: meltano-catalog (818 commits, 664 non-merge), meltano-sit (141), meltano-config (68), meltano-build (12). Apr–Dec 2026.
**Private company work.** In interviews, describe it in general terms. No code, no internal names, no security details.

## Platform shape (from file paths)
Spring Boot "catalog" service (Java) + React/TypeScript app (`meltano-app`, Jest, Playwright) + Python Meltano task pods. Deployed with Helm on GKE (prod + staging), Azure (prod + one dedicated customer), AWS Terraform configs. Config as properties per environment, released through `dev` → release PRs.

## Biggest themes, by size

| Theme | Tickets | When | What you did |
|---|---|---|---|
| **New React UI** | (untagged), MEL-798, 855, 857, 861, 876 | Nov–Dec 2026 | Built most of the new UI: workspace shell, Pipelines table, full-page "+ Ingestion" flow, Plugins, Settings, Warehouses, Personal Settings, Watch, account switcher; Playwright browser tests; review-feedback batches; fixes for edit data loss |
| **AI pipeline diagnosis** | MEL-574, 600, 616, 852 | Aug–Dec 2026 | Diagnosis by Claude for failed runs; real prompt + **200K-token overflow fix**; per-run diagnosis with **parallel + cached** context; diagnosis + next steps in alert emails; Sonnet model upgrades; thinking-block failures fixed; **reuse one diagnosis for every run failing with the same plugin and exact error**; **pause diagnostics when the customer's Claude key is rejected or out of spend**, notify members |
| **Customer AI knowledge base + MCP** | MEL-369, 614, 615, 757 | May–Oct 2026 | KB of the platform; live MCP tools (`search_kb`, `get_kb_doc`); three-way-merge reseed; **MCP `add_connector` refuses secrets and stops storing them in plaintext** |
| **Pipeline types** | MEL-702 | Oct 2026 | Ingestion vs workflow type stored, written to pipeline files, read on deploy; discovery keeps streams when it fails |
| **Review & commit** | MEL-651 | Sep–Oct 2026 | Serialise meltano.yml and lockfiles in Java (no Meltano CLI); commit-on-save; behind a **feature flag**, later turned off in prod and Azure |
| **Run-token security** | MEL-769 | Nov 2026 | Catalog-signed run tokens. Staged rollout: **trust ships before issuing**, staging first, prod issuing off "until every pod trusts the issuer"; reverted and re-landed; then removed the old switch |
| **Task-pod hardening** | MEL-679, Dec 11 fixes | Nov–Dec 2026 | Switch to disable user-supplied pipeline images (they run with the decryption key); **30-day prod log audit** showed no one used them; narrowed the GitHub token given to a task pod to its own repo; fixed command injection through plugin/component/action names; narrowed a Helm RBAC role binding |
| **Observability** | MEL-252 | May–Jun 2026 | Per-workspace Datadog log forwarding with encrypted credentials; structlog aggregation; multi-line logs as one entry; PII redaction |
| **Warehouses** | MEL-328, 508 | Apr–Jul 2026 | SQL Server and ClickHouse as data stores: JDBC config, SSH tunnel, Testcontainers, dbt adapter, reachability check |
| **Connectors in the product** | MEL-343/344, 509, 523, 717/778, 809, 824, 896 | Apr–Dec 2026 | Power BI, Zendesk, SurveyMonkey (private-app auth), QuickBooks (customer's own Intuit OAuth app), **Business Central (Nov 2026)**, SharePoint utility, Google Ads sign-in loop fix; Entra ID plan (MEL-345, Apr) |
| **API for resuming** | MEL-731 | Oct–Nov 2026 | Jobs changed since a time, sorted for resuming; added an index; refactored to avoid a new column |
| **Infra** | MEL-436/463, MEL-393 | May–Jul 2026 | GKE prod configs (~970 lines); sized GCP to match **Azure prod**; heap and memory for the **Spring Boot 2 → 3 upgrade**; OOM fix on large uploads |
| **System integration tests (meltano-sit)** | MEL-499, 508, 574, 657, … | Apr–Dec 2026 | Import runners per connector (Business Central across 7 destinations); full-pipeline-failure SIT for diagnosis; pipeline health tests against a deployed environment; flakiness fixes |
| **Writing** | — | Dec 2026 | A "meltano-blog" skill for writing and reviewing blog posts |

## Interview stories this unlocks
1. **React front end (fills the gap):** the new UI, Nov 2026. Shell, tables, multi-step ingestion flow, settings pages, Playwright tests, review-feedback rounds.
2. **Safe rollout of an auth change (architect role):** run tokens. Trust before issue, staging first, prod switch off until every pod trusts the issuer, revert and re-land. Classic rolling-deploy compatibility.
3. **Security decision with evidence:** disable custom pipeline images after a 30-day log audit showed no users; least-privilege GitHub token per pod.
4. **AI in production, real numbers to fetch:** dedupe diagnoses by plugin + exact error; pause on a dead key. ⚠️ May be the real fix after the agent-swarm incident. Confirm.
5. **Feature flags as a rollback tool:** review & commit shipped behind a flag, turned off per environment.

## Corrections for profile.md
- GKE: config history points to **Azure prod → GKE**, not AWS → GKE. ⚠️ Confirm before saying "from AWS".
- Business Central connector is real (MEL-809, Nov 2026).
- The self-healing "opens a PR" step is not visible in these repos; it may live elsewhere.
