# career

Private log of my job search, interviews and real work.

## Layout

| Path | What it holds |
|---|---|
| `profile.md` | My skills baseline, from my resume. Gaps are measured against it. |
| `interviews/README.md` | Tracker: one row per interview (real, contract or mock). |
| `interviews/YYYY-MM-DD-company-round.md` | One file per interview, from `interviews/_template.md`. |
| `learnings/gaps.md` | Skill gaps found across interviews, and the upskilling plan. |
| `learnings/answer-bank.md` | Best answers to questions I get asked again and again. |
| `learnings/cold-email.md` | Cold email structure and template. |
| `work/` | Notes on my real work: projects, decisions, results. |
| `applications/<company>/` | Tailored resume (`resume.html` + PDF) and form answers. Build: `node applications/build.js <company>`. |

## Flow after each interview

1. Copy `interviews/_template.md` to a new file and fill it in (or paste the transcript and ask Claude to fill it in).
2. Add a row to the tracker.
3. Move each new gap to `learnings/gaps.md` and each improved answer to `learnings/answer-bank.md`.
