# Myself deployment architecture

## Isolation boundary

Myself is deployed as a separate service and uses a separate Neon PostgreSQL project/database. It must not reuse or modify any ZenVentora, eMenu, Accounts, or other existing project's database, credentials, environment variables, services, or deployment settings.

## Components

1. **Neon PostgreSQL** — the only durable source of truth for draw schedules, verified historical results, source provenance, predictions, and scoring records.
2. **Myself API** — the existing FastAPI application in this directory. All analysis and prediction queries must read from the dedicated Neon database. The API must refuse database-dependent requests when the database is unavailable; it must never silently fall back to web data or in-memory state.
3. **ChatGPT connection** — connect the Neon project through its supported ChatGPT connector/MCP integration for direct database inspection. Expose the Myself API through a separately authenticated MCP server for domain-specific operations (coverage, draw history, pre-draw prediction, scoring, and backtesting). Do not expose database credentials or an unauthenticated write endpoint.
4. **Historical ingestion** — source collectors fetch only official/archived records; every imported row carries source URL, source hash, verification state, and draw key. Missing dates remain missing. Secondary sources are discovery aids only until verified.
5. **Research** — four draw schedules remain independent. Prediction snapshots are stored before the target draw and scored only after a verified result is imported.

## Required deployment order

1. Connect the user's Neon account to ChatGPT.
2. Create a new Neon project named `Myself` in the user's account; do not use any existing Supabase or other project.
3. Apply the SQL migrations in order and verify constraints/indexes/RLS-equivalent access controls.
4. Set `DATABASE_URL` and a strong, unique `MYSELF_MCP_TOKEN` only in the new Myself service's secret environment.
5. Deploy a new API/MCP service from this branch in a user-selected hosting workspace. Create new resources only; never adopt, edit, or replace existing resources.
6. Verify `/health`, database connectivity, migrations, and read/write tests before importing historical data.
7. Import the maximum available 24-month history, deduplicate, verify official sources, and publish a coverage report before running predictions.

## Chat workflow

The user asks questions in this ChatGPT conversation. ChatGPT should call the connected Myself tools/API and answer from database results. If the connector or API is unavailable, say so; do not fabricate a result or claim a live database lookup.

## Statistical integrity

A fair independent lottery is not made predictable by adding model complexity. All models must be compared with appropriate random baselines using chronological walk-forward evaluation, untouched holdouts, confidence intervals, and multiple-testing controls. Never claim an edge unless out-of-sample evidence supports it.
