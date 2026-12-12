# Written design exercise: enterprise HR/IT RAG assistant

- **Date:** 2026-11 (approx.)
- **Type:** unknown — practice or live was not confirmed
- **Format:** 9 fields (pipeline, retrieval choice, answer generation, permissions, imperfect info, low confidence, eval + monitoring, biggest risk, confidence)
- **Result:** pending

## Model answer, key choices
- Connectors per source, incremental sync, one doc schema with `acl_principals[]`.
- Structure-based chunks (300–500 tokens) with title + section path.
- Hybrid retrieval (dense + BM25) + cross-encoder rerank.
- Permissions pre-filtered in the index; re-check sensitive sources.
- Source authority rank, superseded docs, cite conflicts, abstain + route to ticket.
- Golden set ~300 questions, zero ACL leaks as a CI gate.
- Biggest risk: permission leakage / ACL drift.

## Gap
- The answer was written for you, not by you. Practise saying it out loud: link it to the 5X RAG service.
