# Begun Assistant: SWE for a foundational AI lab — screen 2

- **Date:** 2026-11 (approx.)
- **Type:** contract
- **Role:** software engineer, model training tasks (may be the same role as screen 1)
- **Platform:** Begun Assistant (AI voice screener)
- **Result:** pending

## Questions covered
1. 5+ years senior/staff → same answer as screen 1 (keep consistent).
2. System you led end to end → self-healing pipelines, two trade-offs (review vs auto-apply; isolation vs speed).
3. Background + what you enjoy.
4. RAG service key decisions → Cube semantic layer (not raw text-to-SQL), Qdrant + 3072-dim embeddings, reranking with only relevant models, intent classification, BYOK, SSE.
5. Hard algorithmic problem → tap-usgs-earthquakes: count-then-split windows under 20,000 rows; state advances only after a full run.
6. Measured impact → **no benchmarks**; answered with correctness evidence (26 SDK tests, found incremental sync silently off).
7. Performance vs correctness → bookmark after full run, accept refetch.
8. Could the provider be trusted for mid-run resume → no, API can't sort by `updated`; safe middle path: track completed windows.
9. Backend-heavy or app-heavy → backend-heavy (bot flipped it to UI — corrected).
10. Ground truth for diagnosis correctness → proxies only: merge, next run, repeat failure.

## What went well
- USGS story shows correctness thinking. "Duplicate is visible, missed event is silent" is a strong principle.

## Gaps found
- No measured numbers (requests, latency) for the USGS tap.
- Need to say clearly which parts Codex wrote vs what you designed.
- Stated preference "UI lowest" conflicts with full-stack positioning. Pick per role.
