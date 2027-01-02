# Project memory

## Product intent & audience

- "Kapda App" — fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Authoritative docs in `docs/`: MASTER_REQUIREMENTS, LOCKED_DECISIONS, ARCHITECTURE, IMPLEMENTATION_PLAN, HANDOVER, plus PROGRESS_TRACKER, CHANGELOG, TEST_REPORT.
- Approved scope: Fabric Register, Supplier (Supplier/Tailor/Supervisor parties), Settings, About; Phase 2 persistence layer done but backend was lost to environment resets and needs rebuild.
- Stock Overview prototype: approved and completed per locked 10-point conditions (Fabric Register only, no IN/OUT forms, demo data only, no production DB/code changes, full ZIP delivery). Bounded-phase discipline: no new feature until current phase verified; after any reset, inspect actual filesystem before claiming work is complete.
- Environment has reset multiple times; verify filesystem state each turn and expect rebuilds.

## Brand personality & voice

- Simple, personal, owner-operated tool. No subtitle/description text below branding. Logo and owner photo remain placeholders pending real assets.

## Visual design & UX direction

- Login screen → shell with routed sidebar sections; no Dashboard. Sidebar limited to approved core sections — reporting lives inside Fabric Register → Stock Overview.
- Fabric Register and party pages have search boxes with live scrollable match lists (case-insensitive partial matching on name, code, phone, company, city).
- Supplier section: tabs for Supplier/Tailor/Supervisor, each with add/edit/search.
- Settings: separate Login Password and Editing Password forms, plus Backup & Restore info card.
- Stock Overview (implemented): new tab inside Fabric Register; report dropdown (Stock Overview / Supplier-wise / Tailor-wise / Supervisor-wise / Fabric-wise); summary cards only "Available Rolls" and "Available Meter"; instant search with similar/partial matches ranked first; sorting Stock High→Low, Low→High, A–Z; All Stock filter (no date filter); searchable multi-select Supplier and Fabric dropdowns side by side with Select All / Deselect All, partial word matching, filters combining. Multi-select dropdown behavior verified via DOM tests: stays open on checkbox selection, closes on DONE, selection persists; list is alphabetical.
- In browser preview, DB-backed records show a notice that the local database runs only in the desktop app — expected, not a bug.

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server port 1420; strict TypeScript; SQLite in OS app-data folder via Tauri.
- Documentation-driven workflow with per-part approval governed by `docs/LOCKED_DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md`.
- Approved code layout: modular `src/login.ts`, `src/shell.ts`, `src/pages.ts`, `src/search.ts`, `src/ui.ts`, `src/types.ts`; `src/main.ts` composes them. Stock Overview: `src/stockoverview.ts`, `src/stockdata.ts`, `src/multiselect.ts`; logic tests in `tests/stockoverview.test.mjs` (kept out of browser build — test uses `process`).
- Phase 2 spec (needs rebuild): versioned DB migrations with WAL-safe backup snapshots before each migration; tables `parties`, `categories`, `settings`; auto codes SUP-001/TLR-001/SV-001.
- Stock Overview export (CSV, opens in Excel; true .xlsx deferred) — filtered records only, column order now: Fabric Name, Supplier Name, Category, Rolls, Yard, Meter, Last Purchase Price, **Supervisor Name, Last Purchase Date, Last Purchase Voucher Number**. The three new fields come from the latest purchase record per fabric (not the first bill). All previous columns, filters, and last-purchase-price logic unchanged. Demo data clearly labeled.
- Test status: stock overview logic tests 20/20 pass; multi-select DOM tests 8/8 pass; frontend build passes. Visual click-through left for user (no browser automation in sandbox). Production code/database untouched.
- Security: Argon2id password hashes; Editing Password separate; recovery credential stored only as hash. Never record actual passwords/codes/tokens anywhere.
- Checkpoint discipline: after each part, update HANDOVER, PROGRESS_TRACKER, CHANGELOG, TEST_REPORT and create ZIP at project root (source + docs only).
- User prefers tightly scoped tasks: "current task only", no auditing unrelated files or repeating verified work.
- Frontend build verified; desktop launch itself untested in sandbox.

## Open questions & assumptions

- Phase 2 backend (`src-tauri/`) lost to environment reset — rebuild required before desktop run; user to confirm go-ahead.
- Export is CSV; confirm whether true .xlsx is wanted in a later phase.
- Outstanding Phase 0 business rules: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery flow UX.
- Real logo and owner photo assets not yet provided.
- User has not yet visually confirmed the app on desktop (`npm run tauri dev`).
- Next queued phase (awaiting user order): full Fabric Account history export + date filter + period totals (IN/OUT/closing balance).