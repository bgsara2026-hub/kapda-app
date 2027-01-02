# Project memory

## Product intent & audience

- "Kapda App" — fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Authoritative docs in `docs/`: MASTER_REQUIREMENTS, LOCKED_DECISIONS, ARCHITECTURE, IMPLEMENTATION_PLAN, HANDOVER, plus PROGRESS_TRACKER, CHANGELOG, TEST_REPORT.
- Approved scope: Fabric Register, Supplier (Supplier/Tailor/Supervisor parties), Category Management, Settings, About; Phase 2 persistence layer done but backend was lost to environment resets and needs rebuild.
- Stock Overview prototype: approved and completed per locked 10-point conditions. Bounded-phase discipline: no new feature until current phase verified; after any reset, inspect actual filesystem before claiming work is complete.
- Environment has reset multiple times; verify filesystem state each turn and expect rebuilds.

## Brand personality & voice

- Simple, personal, owner-operated tool. No subtitle/description text below branding. Logo and owner photo remain placeholders pending real assets.

## Visual design & UX direction

- Login screen → shell with routed sidebar sections; no Dashboard. Sidebar limited to approved core sections — reporting lives inside Fabric Register (Stock Overview and Fabric Account History).
- Fabric Register and party pages have search boxes with live scrollable match lists (case-insensitive partial matching on name, code, phone, company, city).
- Supplier section: combined tabs for Supplier/Tailor/Supervisor plus Category Management. Each tab now has a working record list table, "+ Add" button opening a modal form, per-row Edit, and live partial search. New records get next automatic code (SUP-00x/TLR-00x/SV-00x). Each tab shows a demo-only notice; demo data resets on reload.
- Settings: separate Login Password and Editing Password forms, plus Backup & Restore info card.
- Stock Overview (implemented): tab inside Fabric Register; report dropdown (Stock Overview / Supplier-wise / Tailor-wise / Supervisor-wise / Fabric-wise); summary cards only "Available Rolls" and "Available Meter"; instant search with similar/partial matches ranked first; sorting Stock High→Low, Low→High, A–Z; All Stock filter (no date filter); searchable multi-select Supplier and Fabric dropdowns side by side with Select All / Deselect All. Multi-select behavior verified via DOM tests.
- Fabric Account History (implemented, demo data): inside Fabric Register → Fabric Accounts tab. Full transaction list (date, voucher, IN/OUT type, party, rolls, meter, rate, supervisor); From/To date filters with Apply/Clear; period summary Total IN, Total OUT, Closing Balance (carry-forwards opening balance before From-date); two CSV export buttons (complete and filtered, totals appended).
- In browser preview, DB-backed records show a notice that the local database runs only in the desktop app — expected, not a bug.

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server port 1420; strict TypeScript; SQLite in OS app-data folder via Tauri.
- Documentation-driven workflow with per-part approval governed by `docs/LOCKED_DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md`.
- Approved code layout: modular `src/login.ts`, `src/shell.ts`, `src/pages.ts`, `src/search.ts`, `src/ui.ts`, `src/types.ts`; `src/main.ts` composes them. Stock Overview: `src/stockoverview.ts`, `src/stockdata.ts`, `src/multiselect.ts`; Fabric Account History: `src/fabricaccount.ts` (demo transactions in `src/stockdata.ts`). Party/category demo data in a new demo-data module; Supplier section implemented in `src/pages.ts` with modal form styles in `src/styles.css`.
- Phase 2 backend (needs rebuild): owns `src-tauri/` (`lib.rs`, `Cargo.toml`), future `src/tauri.ts`/`src/api.ts` — no file conflicts with party management frontend. Versioned DB migrations with WAL-safe backup snapshots; tables `parties`, `categories`, `settings`; auto codes SUP-001/TLR-001/SV-001. Real accounts will reuse the fabric account history layout.
- Stock Overview export (CSV, opens in Excel; true .xlsx deferred) — filtered records only, column order: Fabric Name, Supplier Name, Category, Rolls, Yard, Meter, Last Purchase Price, Supervisor Name, Last Purchase Date, Last Purchase Voucher Number. Fields from latest purchase record per fabric. Do not modify Stock Overview export or dropdowns without approval.
- Supplier Management task (completed, demo data only): Add/Edit/Search/List for all four tabs, kept in existing combined section; no SQLite/Rust backend, no changes to login, Stock Overview, Fabric Account, or Phase 2-owned files.
- Test status: party management 12/12; stock overview 20/20; fabric account 12/12; multi-select 10/10; frontend build passes. Visual click-through left for user. Tests in `tests/` kept out of browser build (they use `process`).
- Security: Argon2id password hashes; Editing Password separate; recovery credential stored only as hash. Never record actual passwords/codes/tokens anywhere.
- Checkpoint discipline: after each part, update HANDOVER, PROGRESS_TRACKER, CHANGELOG, TEST_REPORT and create ZIP at project root (source + docs only).
- User prefers tightly scoped tasks: "current task only", no auditing unrelated files or repeating verified work; report changed files and test results, then stop.

## Open questions & assumptions

- Phase 2 backend (`src-tauri/`) lost to environment reset — rebuild required before desktop run; user to confirm go-ahead.
- Export is CSV; confirm whether true .xlsx is wanted in a later phase.
- Outstanding Phase 0 business rules: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery flow UX.
- Real logo and owner photo assets not yet provided.
- User has not yet visually confirmed the app on desktop (`npm run tauri dev`).
- Party management currently runs on demo data; real DB-backed records (including Category Management) arrive with the Phase 2 rebuild.