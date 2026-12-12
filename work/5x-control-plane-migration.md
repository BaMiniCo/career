# 5X → single control plane → Meltano infrastructure (migration + documentation)

Source: your own account, 2026-12-12 (Begun platform screen practice). Not on the resume yet.

## Context
- 5X ran **many control planes and many data planes**: each client had its own data plane, each tied to its own control plane.
- Infra was **not properly documented**, and much was done by hand: `kubectl` to start or add services, adding cloud and Kubernetes resources manually.
- When 5X was **acquired by Meltano** ⚠️ (confirm this is public), the infra had to move to Meltano's.

## Why move
- 5X infra was on **AWS**; moved to **GCP** because AWS bills were high and GCP offered 2 years of credits (your account, 2026-12-12). Note: the Meltano GKE move looks like Azure → GKE in configs; keep the two stories separate.

## What you personally did
- **Documented the whole infrastructure.**
- **Moved manual resources into Terraform.**
- **Wrote the migration plan:** all technical sections, pre-flight checks, test steps, commands to run during the migration, post-migration checks, cool-down period.

## How the migration ran
1. Many control planes → **one control plane**, data planes stay per client (customer data stays in its own data plane).
2. Then single control plane + data planes → **Meltano's infrastructure**.
- **Pilot** on a dummy customer for every migration step.
- **Pre-flight checks** before each run.
- **Cool-down window** per data plane (6–10 h), planned around each one's running pipelines.
- **Before and after ran in parallel** until the results matched.
- **A rollback plan for each step** (step 3 has its own rollback, step 7 its own).
- **Data checks after migration:** every pipeline's data reached its destination.
- Old services retired.

## Problem found and how it was handled
- `terraform plan` showed small unexpected adds/changes: drift between hand-made resources and the code.
- Rule: clean the drift until the plan is clear, then apply only inside the agreed window. No production applies or manual changes outside the window.

## Still missing (fill in)
- [ ] How many clients / data planes; which clouds
- [ ] How long the whole migration took
- [ ] Downtime per client (zero? minutes?)
- [ ] How you handled drift: `terraform import`, import blocks, or recreate
- [ ] Your role vs team: did you lead it? team size?
- [ ] Any incident or real rollback used
