# Current problem: write pipeline state from the target, next to the data

Source: your own account, 2026-12-12 (Begun platform screen). Meltano, in progress.

## Today
- Singer tap → target. A separate **state backend** stores bookmarks in a state schema in the customer's warehouse.
- Tap reads the bookmark (any replication column), syncs from after it, and emits records + STATE.
- Target loads the data, then emits state; the state backend writes it.

## Problem
- Customers move tables to another warehouse or instance (Snowflake → Snowflake, Cloud SQL, Postgres…).
- State must move with the data and the pipeline must know it moved, or you get duplicates or data loss.

## What you're building
- The **target writes the state** wherever the data lands. Less dependence on the state backend.
- State lives with the data → simpler rollback, and "time travel": restore data to a point and the matching state comes with it.

## Open questions to be ready for (fill in what's real)
- [ ] Same transaction for data + state? Which warehouses can't (e.g. no multi-statement transactions)?
- [ ] Migration path from the existing state backend; which one is the source of truth during cutover?
- [ ] Locking for concurrent runs (you built locks for the MSSQL and ClickHouse backends)
- [ ] One tap, several targets?
- [ ] Status: design, prototype, or shipping?
