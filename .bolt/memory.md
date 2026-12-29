# Project memory

## Product intent & audience

- "Kapda App" — a fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Documentation is now imported (at project root, not in `docs/`): `MASTER_REQUIREMENTS.md`, `LOCKED_DECISIONS.md`, `ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, `HANDOVER.md`, `BOLT_IMPLEMENTATION_PROMPT.md`, plus `README.md`, `PROGRESS_TRACKER.md`, `CHANGELOG.md`, `TEST_REPORT.md`.
- Approved sections: Fabric Register, Supplier, Settings, About. Business functions (data entry, persistence) are NOT yet implemented.

## Brand personality & voice

- Simple, personal, owner-operated tool: sidebar branding "Kapda App" / "Created by Murtaza"; logo and owner photo are placeholders pending real assets.

## Visual design & UX direction

- Current UI is a starter navigation shell only: sidebar navigation, four sections with correct tabs and toolbar placeholders; search boxes render but only echo input.
- No login screen yet; login is part of Phase 1 scope (shell, branding, login, navigation, searchable controls).

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server on port 1420; strict TypeScript; SQLite backend in OS app-data folder via Tauri (single `initialize_database` command, one starter table; no business schema).
- Strict inspect-only constraint from user: no file modification/implementation/redesign/features/DB or config changes until explicit approval.
- Documentation-driven workflow: `LOCKED_DECISIONS.md` and `IMPLEMENTATION_PLAN.md` govern phases; user approval required before starting Phase 1.
- Known import issues (fix pending approval): (1) entry point mismatch — page loads `/src/main.ts` but file is at project root, causing blank preview ("Failed to load url /src/main.ts"); (2) docs sit at root while all references expect a `docs/` folder.

## Open questions & assumptions

- Awaiting user approval to fix the `/src/main.ts` path and docs folder location (import repair only), then to begin Phase 1.
- Phase 0 decisions still outstanding from user: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery design.
- Assumption: SQLite via Tauri is the intended database (confirmed by architecture docs presence; details in `ARCHITECTURE.md`).
- Real logo and owner photo assets not yet provided.