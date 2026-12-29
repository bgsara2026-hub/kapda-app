# CHANGELOG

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
