# Domain Expert Interview (AI voice)

- **Date:** 2026-11 (approx.)
- **Type:** contract
- **Domain chosen:** software design (HLD/LLD) + Singer SDK connectors and distributed async systems
- **Result:** pending

## Questions covered
1. Pick a domain → mentioned gaming (RPG, shooters) next to backend. Drop hobbies here.
2. Background → see warning below.
3. A connector you built → Microsoft Dynamics Business Central for Britannia Bank: Entra ID OAuth app, one-click "Connect with Microsoft", built in 3 days, saves "hundreds of dollars a week".
4. How you set up a connector project → requirements, tests first, docs + review, build, customer updates.
5. When is it done → answered "customer says it's solved". Weak: no technical checks.
6. Review a colleague's plan (4 issues) → deploy straight to prod (no staging/UAT), sync HTTP only, transforms inside connector, 2 days per ERP connector unrealistic.
7. Release moved up 2 weeks → cut scope not quality, core streams first, phased release.
8. Feedback request.

## ⚠️ Warning: an answer not in your resume
The background answer prepared for this interview said you started in finance (FP&A, BI, audit) and "now work at Precision AQ on healthcare pipelines". **Neither is in your resume** (current: Meltano, Mar 2026 – present). If this is not true, never say it again. If it is true, add it to the resume.

## Gaps found
- "Definition of done": lead with technical checks (reconciliation, state resume, token refresh, retries, alerts), then customer sign-off.
- Named Kafka, Celery, Temporal with no design decision behind them.
- Process order was muddled (AI planning said after development).
- "Singer SDK" heard as "single SDK" twice.
- Few numbers.
