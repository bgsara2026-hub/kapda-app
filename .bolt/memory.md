# Project memory

## Product intent & audience

- "Kapda App" — fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Authoritative docs in `docs/`: MASTER_REQUIREMENTS, LOCKED_DECISIONS, ARCHITECTURE, IMPLEMENTATION_PLAN, HANDOVER, plus PROGRESS_TRACKER, CHANGELOG, TEST_REPORT.
- Approved sections: Fabric Register, Supplier, Settings, About. Business functions (data entry, persistence) remain unimplemented.

## Brand personality & voice

- Simple, personal, owner-operated tool. No subtitle/description text below branding (explicitly removed). Logo and owner photo remain placeholders pending real assets.

## Visual design & UX direction

- App starts on a login screen; after sign-in, shell shows sidebar with exactly the four sections, each with its own routed page. No Dashboard.
- Fabric Register and Supplier have search boxes with live scrollable match lists as-you-type (UI only, unconnected to data).
- Settings has two separate password forms (Login Password, Editing Password — current/new/confirm each) plus a Backup & Restore info card.
- About page structured with owner photo and logo placeholders.
- Login currently accepts any non-empty password as placeholder gate; Settings password forms show a note that real credential checking comes in the security phase.

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server port 1420; strict TypeScript; SQLite backend in OS app-data folder via Tauri (single `initialize_database` command, starter table; no business schema). In browser preview, DB status shows "Preview shell" — expected, not a bug.
- Documentation-driven workflow: `docs/LOCKED_DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md` govern phases; approval per part. Phase 0 import repair (src entry files into `src/`, docs into `docs/`) completed earlier; no UI/DB/config changes in that repair.
- Phase 1 Part A implemented (user-approved): modular files `src/login.ts`, `src/shell.ts`, `src/pages.ts`, `src/search.ts`, `src/ui.ts`, `src/types.ts`; `src/main.ts` composes them; `src/styles.css` extended. Production build passes (one compile error fixed during run).
- Strict rules honored: no DB, no business logic, no dashboard, no unapproved features; existing config/docs preserved; Parts B/C not started.
- Checkpoint discipline: after each part, update HANDOVER, PROGRESS_TRACKER, CHANGELOG, TEST_REPORT and create ZIP backup at project root (source + docs only, no build output). Backup created: `kapda-app-phase1-partA-backup.zip`.
- Authentication requirement: password UIs exist but store nothing yet; real credential checking deferred to security phase. Never record actual passwords/codes in memory or code.

## Open questions & assumptions

- Awaiting next instruction (Part B/C scope or other). Phase 0 business-rule decisions still outstanding: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery design.
- Login credential-checking approach and where password hashes live (DB security phase) not yet decided.
- Real logo and owner photo assets not yet provided.
- User has not yet visually confirmed login/navigation in preview (verified only by build + code review).