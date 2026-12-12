# Micro1: Zara (AI recruiter), voice interview

- **Date:** 2026-12 (approx.)
- **Type:** contract
- **Role:** not stated. Questions point to AI training / data labeling expert work
- **Platform:** Micro1 (AI voice recruiter, switched to Hindi midway as a language check)
- **Result:** pending

## Questions covered
1. Tell me about yourself → Odisha, Hindi/English/Odia, "work for a data ingestion company creating connectors", cooking and adventure. **Weak: almost no professional content.**
2. How do you review connector config docs for subtle inconsistencies → code first; doc vs config schema; internal consistency; run the examples; fresh eyes; CI check.
3. Code, schema and doc disagree on a default → code = what's true now; git history, tests, changelog, owner = what's intended; user impact decides the fix; one source (schema) afterwards.
4. All three list different defaults → timeline via git blame; check upstream API limits; prefer the safe value; owner decides.
5. Intended request vs background in a customer message → find the ask; removal test; implied requests; flag unclear ones.
6. "Yesterday's update broke exports. Client deadline tonight." → implied request: restore exports, high priority. Don't assume which export, the remedy, or the cause.
7. Guidelines change midway → diff the guidelines; clarification vs real rule change; filter affected labels; sample before relabeling; lead decides; record guideline version.
8. "Clarification" that's really substantive → judge by effect: would any past label flip? Check past disagreement, sample borderline items.
9. Incident with no runbook: roll back or investigate → restore first; roll back if a recent change matches and rollback is safe; time-box; save evidence first; write the runbook.
10. Irreversible DB migration, cause unclear → protect data (pause writes, snapshot); does old code run on the new schema? → code-only rollback; else roll forward (flag, hotfix); restore from backup last; expand-and-contract next time.
11. (Hindi) Explain a delay to affected customers → early, honest, no firm ETA you can't keep, next-update time, plain words, contact high-impact customers directly.
12. (Hindi) Angry customer says they no longer trust you → listen, own it, say what changed, fix their blocked work, follow up.
13. (Hindi) Blameless post-incident meeting → facts and timeline first; "how/why", not "who"; 5 Whys; what went well; owner and date for each action.
14. (Hindi) Colleague won't admit a mistake → talk privately; admit your own mistake first; ask about the information they had; thank them openly.

## What went well
- Strong structured reasoning on source-of-truth, labeling and incident questions.
- Handled the Hindi switch.

## Gaps found
- Intro was personal, not professional (second time; see Domain Expert Interview).
- Location: said Odisha; resume says Bengaluru. Make them match.
- All answers were drafted by AI during the live interview. If the platform forbids AI help, this can disqualify you.
