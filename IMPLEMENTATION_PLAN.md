# IMPLEMENTATION PLAN

## Phase 0 — inspect starter and lock unresolved business rules
Do not guess:
- Fabric ID exact format.
- IN/OUT rate basis.
- Debit/Credit orientation and how balances are represented for mixed Yard/Meter units.
- Bill/Voucher uniqueness scope.
- Whether one Fabric IN voucher may contain multiple suppliers.
- Backup schedule details and retention deletion behavior.
- Secure implementation of requested master-password recovery.

## Phase 1 — app foundation and approved UI
Tauri shell, four main sections, app branding, login, route navigation, searchable controls, responsive desktop layout. Add actual user logo/photo later by replacing placeholders.

## Phase 2 — database and master records
SQLite migrations, category management, Supplier/Tailor/Supervisor records, branches, search indexes, secure password settings.

## Phase 3 — Fabric Accounts
Create/edit/view account, photos, price history, full-page account detail, filters and searchable selection.

## Phase 4 — Fabric IN and OUT
Multi-line vouchers, validation, stock updates, party histories, signatures, editing-password protection and correction audit trail.

## Phase 5 — Inventory and Ledger
Approved debit/credit and unit semantics, full ledger, date/party filters, totals and copy.

## Phase 6 — Excel import/export
Templates, preview, validation, duplicate whole-document detection, atomic import, complete master export and date-range export.

## Phase 7 — USB and local backup/restore
Complete app package including photos; Excel emergency export; validation; restore confirmation; backup inventory by date/month/year; real restore test.

## Phase 8 — OneDrive (later, after core app)
Manual Sync Now, 24-hour automatic backup check, app-close check, offline retry, changed-data packaging, backup history and replacement-PC restore. Not live multi-PC sync.

## Phase 9 — final verification and handover
Build release, test workflows, migration tests, backup/restore on clean profile/second PC, verify attachments, update docs and provide final ZIP.

## Bolt workflow
Implement one phase at a time. Do not remove requirements to save tokens. Before context/token exhaustion, update progress and handover docs and provide a complete ZIP. Never report unimplemented placeholders as done.
