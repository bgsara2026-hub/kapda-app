# Project memory

## Product intent & audience

- "Kapda App" — fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Authoritative docs in `docs/`: MASTER_REQUIREMENTS, LOCKED_DECISIONS, ARCHITECTURE, IMPLEMENTATION_PLAN, HANDOVER, plus PROGRESS_TRACKER, CHANGELOG, TEST_REPORT.
- Approved scope so far: Fabric Register, Supplier, Settings, About; Phase 2 added Tailor/Supervisor parties, Category Management, and persistence.

## Brand personality & voice

- Simple, personal, owner-operated tool. No subtitle/description text below branding. Logo and owner photo remain placeholders pending real assets.

## Visual design & UX direction

- Login screen → shell with routed sidebar sections; no Dashboard.
- Fabric Register and party pages have search boxes with live scrollable match lists (now wired to real data: case-insensitive partial matching on name, code, phone, company, city).
- Supplier section has tabs for Supplier/Tailor/Supervisor, each with add/edit/search.
- Settings: separate Login Password and Editing Password forms (current/new/confirm), plus Backup & Restore info card.
- In browser preview, DB-backed records show a notice that the local database runs only in the desktop app — expected, not a bug.

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server port 1420; strict TypeScript; SQLite in OS app-data folder via Tauri.
- Documentation-driven workflow with per-part approval governed by `docs/LOCKED_DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md`.
- Phase 1 Part A (approved): modular files `src/login.ts`, `src/shell.ts`, `src/pages.ts`, `src/search.ts`, `src/ui.ts`, `src/types.ts`; `src/main.ts` composes them.
- Phase 2 Parts A+B implemented and verified (work was rebuilt after two environment resets): versioned DB migrations with automatic WAL-safe backup snapshots before each migration (no drop/reset); tables `parties` (role types Supplier/Tailor/Supervisor), `categories`, `settings`; auto codes SUP-001/TLR-001/SV-001 sequences.
- Security: login performs real password check with Argon2id hashes; Editing Password separate; recovery credential stored only as hash (verified by test that DB file contains no plaintext). Never record actual passwords/codes/tokens in memory or code.
- Backend covered by 7 Rust tests, all passing (migrations, snapshots, code sequences, search, edit-preserve-code, category CRUD, password separation). Frontend build and backend compile both pass; desktop launch itself untested in sandbox.
- Checkpoint discipline: after each part, update HANDOVER, PROGRESS_TRACKER, CHANGELOG, TEST_REPORT and create ZIP backup at project root (source + docs only). Latest: `kapda-app-phase2-backup.zip`.
- Next phase per locked docs: Stock Overview, Reports, Excel functions.

## Open questions & assumptions

- Awaiting user review of Phase 2 and next instruction.
- Outstanding Phase 0 business-rule decisions: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery design (hash storage now in place; recovery flow UX undecided).
- Real logo and owner photo assets not yet provided.
- User has not yet visually confirmed the app on desktop (`npm run tauri dev`); sandbox verification was tests + builds only.