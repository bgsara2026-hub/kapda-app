# Project memory

## Product intent & audience

- Project: "Kapda App" — imported handover project; details (purpose, audience, features) are defined in a `docs/` folder that has not yet been imported.

## Brand personality & voice

- Not yet determinable — no documentation, UI, or source code imported.

## Visual design & UX direction

- No UI exists yet; no screens, components, or design direction observed.
- Any visual/UX requirements are expected to come from the missing docs (especially `MASTER_REQUIREMENTS.md` and `LOCKED_DECISIONS.md`).

## Decisions, constraints & rationale

- Stack (from starter scaffolding): Vite + TypeScript + Tauri 2; dev server on port 1420; strict TypeScript config.
- User has imposed a strict inspect-only constraint: no modifying, creating, deleting, renaming, or overwriting files; no implementation, redesign, new features, or DB/config changes until explicit approval.
- Documentation-driven workflow: `docs/LOCKED_DECISIONS.md` and `IMPLEMENTATION_PLAN.md` are expected to govern implementation phases (e.g., "Phase 1 UI implementation"); user requires approval before starting Phase 1.
- Report on first inspection (baseline): project import is incomplete.

## Open questions & assumptions

- Are the six docs (`MASTER_REQUIREMENTS.md`, `LOCKED_DECISIONS.md`, `ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`, `HANDOVER.md`, `BOLT_IMPLEMENTATION_PROMPT.md`) available for re-import? They are the authoritative source for requirements and locked decisions.
- Will `src/` (page references `/src/main.ts`, currently missing → "Failed to load url /src/main.ts") and `src-tauri/` (Tauri/Rust backend, SQLite per README) be re-imported, or rebuilt from scratch?
- Assumption: the intended database is SQLite via Tauri, pending confirmation from `ARCHITECTURE.md`.
- Project is NOT ready for Phase 1 UI implementation until docs and source are in place; awaiting user approval and re-import.