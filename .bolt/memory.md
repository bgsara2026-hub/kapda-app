# Project memory

## Product intent & audience

- "Kapda App" — fabric/textile business management app for owner Murtaza ("Created by Murtaza" branding). Authoritative docs in `docs/`: MASTER_REQUIREMENTS, LOCKED_DECISIONS, ARCHITECTURE, IMPLEMENTATION_PLAN, HANDOVER, plus PROGRESS_TRACKER, CHANGELOG, TEST_REPORT.
- Approved scope: Fabric Register, Supplier (Supplier/Tailor/Supervisor parties), Settings, About; persistence layer done in Phase 2. Stock Overview approved next (see Decisions).
- Environment has reset multiple times; earlier Phase 2 backend (`src-tauri/`, `api.ts`, `tauri.ts`) was lost and previous work was rebuilt before — expect rebuilds and verify filesystem state each turn.

## Brand personality & voice

- Simple, personal, owner-operated tool. No subtitle/description text below branding. Logo and owner photo remain placeholders pending real assets.

## Visual design & UX direction

- Login screen → shell with routed sidebar sections; no Dashboard. Sidebar stays limited to approved core sections — reporting lives inside Fabric Register → Stock Overview, not as separate sidebar items.
- Fabric Register and party pages have search boxes with live scrollable match lists (case-insensitive partial matching on name, code, phone, company, city).
- Supplier section: tabs for Supplier/Tailor/Supervisor, each with add/edit/search.
- Settings: separate Login Password and Editing Password forms, plus Backup & Restore info card.
- Stock Overview prototype UX (approved spec): report dropdown (Stock Overview / Supplier-wise / Tailor-wise / Supervisor-wise / Fabric-wise); summary cards only "Available Rolls" and "Available Meter" (no Fabric Account, no Yard card); instant search with similar/partial matches ranked first; sorting by Stock High→Low, Low→High, A–Z; All Stock filter (no date filter); searchable multi-select Supplier and Fabric dropdowns side by side with Select All / Deselect All, partial word matching (e.g. "Nदा"), filters combining.
- In browser preview, DB-backed records show a notice that the local database runs only in the desktop app — expected, not a bug.

## Decisions, constraints & rationale

- Stack: Vite + TypeScript + Tauri 2; dev server port 1420; strict TypeScript; SQLite in OS app-data folder via Tauri.
- Documentation-driven workflow with per-part approval governed by `docs/LOCKED_DECISIONS.md` and `docs/IMPLEMENTATION_PLAN.md`.
- Approved code layout: modular files `src/login.ts`, `src/shell.ts`, `src/pages.ts`, `src/search.ts`, `src/ui.ts`, `src/types.ts`; `src/main.ts` composes them.
- Phase 2 spec (needs rebuild after reset): versioned DB migrations with WAL-safe backup snapshots before each migration; tables `parties` (roles Supplier/Tailor/Supervisor), `categories`, `settings`; auto codes SUP-001/TLR-001/SV-001.
- Stock Overview prototype (user-approved, not yet built): no separate IN/OUT entry forms — IN/OUT stays in existing Fabric Register, no duplicates. Excel export exports only filtered records with column order: Fabric Name, Supplier Name, Category, Rolls, Yard, Meter, Last Purchase Price. Last Purchase Price = rate from latest purchase bill per fabric (no average/max/min; ties broken by latest transaction record). Must not touch production code/database or delete data; deliver full prototype ZIP with honest test report (search, sorting, single/multi supplier & fabric selection, combined filters, export verification).
- Security: Argon2id password hashes; Editing Password separate; recovery credential stored only as hash. Never record actual passwords/codes/tokens anywhere.
- Checkpoint discipline: after each part, update HANDOVER, PROGRESS_TRACKER, CHANGELOG, TEST_REPORT and create ZIP backup at project root (source + docs only). Latest known: `kapda-app-phase2-backup.zip` (may be lost to resets).
- Frontend build and backend compile verified previously; desktop launch itself untested in sandbox.

## Open questions & assumptions

- Stock Overview to be built as frontend prototype with clearly labeled demo data in sandbox (production DB untouched), pending user's go-ahead — response asking to start was sent.
- Does an actual separate "Stock Overview Prototype" exist on the user's side? Not found in this environment; assumption is it must be built fresh per the approved spec.
- Outstanding Phase 0 business rules: Fabric ID format, IN/OUT rate basis, debit/credit and mixed-unit balance semantics, voucher uniqueness scope, multi-supplier vouchers, backup retention specifics, password recovery flow UX.
- Real logo and owner photo assets not yet provided.
- User has not yet visually confirmed the app on desktop (`npm run tauri dev`).