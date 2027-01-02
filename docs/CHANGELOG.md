# CHANGELOG

## 0.4.1 — Fabric Account History (demo data)
- Fabric Accounts tab now opens a demo fabric account detail: full transaction history, From/To date filters with Apply/Clear, period Total IN / Total OUT / Closing Balance cards (opening balance carried forward), CSV export of complete or date-filtered history with totals appended.
- Demo data only; Stock Overview export/dropdowns untouched; no new sidebar items; production code/DB untouched.
- 11 logic tests pass (history, date filtering, totals, closing balance, export columns); all prior tests still pass (20/20 stock overview, 8/8 dropdown); build passes.

## 0.4.0 — Stock Overview Prototype (frontend, demo data)
## 0.4.0 — Stock Overview Prototype (frontend, demo data)
- New "Stock Overview" tab inside Fabric Register only. No separate sidebar items, no separate IN/OUT entry forms.
- Report dropdown: Stock Overview / Supplier-wise / Tailor-wise / Supervisor-wise / Fabric-wise.
- Summary cards: only Available Rolls and Available Meter.
- Instant search with similar/partial-word-first ranking; sorting High→Low, Low→High, A–Z; All Stock filter; no date filter.
- Searchable multi-select Supplier and Fabric dropdowns (single/multi selection, Select All / Deselect All), filters combine.
- CSV export (opens in Excel) of only filtered records; columns: Fabric Name, Supplier Name, Category, Rolls, Yard, Meter, Last Purchase Price. Last Purchase Price = rate from the latest purchase bill (no averaging; same-date ties resolved by latest transaction record).
- Demo data clearly labeled. Production code paths and database untouched.
- 16 logic tests pass; frontend build passes.

## 0.3.0 — Phase 2: Database + Master Records
## 0.2.0 — Phase 1 Part A
- Desktop shell rebuilt modularly: login screen at startup, sidebar with exactly four approved sections, no dashboard.
- Branding preserved: “Kapda App”, “Created by Murtaza” beneath, logo placeholder beside app name.
- Full navigation/routing for Fabric Register, Supplier, Settings, About.
- Settings: Login Password and separate Editing Password change UIs (persistence in a later phase).
- About page basic structure with owner photo and logo placeholders.
- Reusable instant-search list component (case-insensitive partial/prefix matching, keyboard navigation, clear) ready for wiring to records.
- No database, business logic or configuration changes.

## 0.1.1 — Import repair
- Moved all documentation files into `docs/` to match documented references.
- Moved `main.ts` and `styles.css` into `src/`; `index.html` now loads `/src/main.ts`, fixing the blank preview.
- No UI, business logic, database or configuration changes.

## 0.1.0 — Starter handoff
- Added Tauri 2 + Vite + TypeScript + Rust + SQLite scaffold.
- Added four-section navigation shell.
- Added approved app branding text and placeholders for logo/owner photo.
- Documented instant searchable list requirements and backup plan.
- No production business workflows implemented yet.
