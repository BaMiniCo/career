# Scispot: Full Stack AI Engineer

- **JD:** https://www.ycombinator.com/companies/scispot-io/jobs/SuXlbFO-full-stack-ai-engineer (read 2026-12-22)
- **Apply:** https://www.workatastartup.com/application?signup_job_id=97371 (needs your YC login)
- **Terms:** full-time, $80K–$120K, 0.10% equity, 6+ years, remote (India listed)
- **Hiring manager:** Satya Singh, co-founder
- **Status:** draft, not submitted

## Check first
- The JD lists India as a remote location but also says "US citizen/visa only". Answer visa questions truthfully; the note below asks.
- The page shows the job as posted 6 months ago. It may be stale.

## Note to the founders (paste)

Hi Satya,

I build AI agents and data integrations, and I take them through to the UI that customers use.

At Meltano I built an agent that watches data pipelines, diagnoses each failure with Claude, writes the fix and opens a pull request for an engineer to review. Fix time went from days to under an hour. I also created 4 open-source connectors and built most of our new React and TypeScript app. Before that, at 5X, I built and owned a RAG service that answers plain-English questions from each client's own warehouse.

Your plan to turn one-off instrument integrations into reusable connectors is close to work I do now. Lab workflows are new to me, but physical ones are not: at Blinkit I led a pod of 4 that tracked goods across 20 warehouses and about 600 dark stores.

Public code: https://github.com/MeltanoLabs/tap-powerbi and https://github.com/meltano/meltano-state-backend-clickhouse

I am based in India. The post lists India as a remote location but also says "US citizen/visa only". Can you hire here?

Abhishek

## One product you took from idea to production (paste)

**Product:** self-healing data pipelines at Meltano.

**Unclear at the start:** how far to trust an AI agent with a customer's pipeline. It could apply fixes itself, or propose them for review.

**Decision:** every fix goes through a pull request and a human review. A missing fix costs an engineer some time. A wrong fix can damage a pipeline that was working. I won back the speed by preparing the agent's context in parallel and caching it.

**Shipped:** an agent that watches every pipeline, diagnoses failures with Claude, writes the fix and opens the pull request. Users see the diagnosis and next steps in the app and in alert emails. I also fixed a context overflow at 200K tokens.

**What changed:** time to fix a failed pipeline went from days to under an hour. Together with the connectors I built, this helped win enterprise accounts worth over $200K a year.

## Short fields

| Field (guess: I could not see the form) | Answer |
|---|---|
| Current role | Senior Backend Engineer, Meltano (Mar 2026 – present) |
| Experience | 8+ years |
| Location | Bengaluru, India (confirm: your notes also say Odisha) |
| Links | github.com/BaMiniCo, linkedin.com/in/abhishek007 |
| US work authorization / sponsorship | You answer |
| Notice period, expected salary | You answer |

## JD fit

| JD asks for | Evidence | Gap |
|---|---|---|
| Agents that take action | Self-healing agent, MCP tools | — |
| Retrieval and search | RAG at 5X: Qdrant, reranking | No OpenSearch or graph database |
| Reusable connectors | 4 extractors, 5X ingestion layer | No lab instruments |
| React + TypeScript, Spring Boot, Python | Meltano app, 5X, Blinkit | No Next.js |
| AWS, EKS | EKS, ECS, Fargate, S3 | No Lambda |
| Talks to users | — | Have one real customer conversation ready |
| Regulated industries | Banking customer, invoice compliance | No life sciences |
