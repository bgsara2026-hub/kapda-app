# Project memory

## Product intent & audience

- "Kapda App" — a fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Documentation lives in `docs/`: MASTER_REQUIREMENTS, LOCKED_DECISIONS, ARCHITECTURE, IMPLEMENTATION_PLAN, HANDOVER, BOLT_IMPLEMENTATION_PROMPT, plus PROGRESS_TRACKER, CHANGELOG, TEST_REPORT.
- Approved sections: Fabric Register, Supplier, Settings, About. Business functions (data entry, persistence) are NOT yet implemented.

## Brand personality & voice

- Simple, personal, owner-operated tool: sidebar branding "Kapda App" / "Created by Murtaza"; logo and owner photo are placeholders pending real assets.

## Visual design & UX direction

- Current UI is a starter navigation shell only: sidebar navigation, four sections with correct tabs and toolbar placeholders; search boxes render but only echo input.
- No login screen yet; login is part of Phase 1 scope (shell, branding, login, navigation, searchable controls).
- In browser preview, Tauri-specific DB status shows "Preview shell" — expected outside desktop app, not a bug.

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server on port 1420; strict TypeScript; SQLite backend in OS app-data folder via Tauri (single `initialize_database` command, one starter table; no business schema).
- Strict inspect-only constraint from user: no file modification/implementation/redesign/features/DB or config changes until explicit approval per task.
- Documentation-driven workflow: `docs/LOCKED_DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md` govern phases; user approval required before starting Phase 1.
- Import repair completed (user-approved, minimal scope): frontend entry files (`main.ts`, `styles.css`) moved into `src/` fixing the blank-preview "Failed to load url /src/main.ts" error; all documentation moved into `docs/` with cross-references updated. `docs/HANDOVER.md` and `docs/CHANGELOG.md` record the repair.
- No UI, business logic, DB, or config changes were made in the repair; no files deleted.

## Open questions & assumptions

- Awaiting further instructions; Phase 1 not started. Phase 0 business-rule decisions still outstanding from user: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery design.
- Assumption: SQLite via Tauri is the intended database (details in `docs/ARCHITECTURE.md`).
- Real logo and owner photo assets not yet provided.