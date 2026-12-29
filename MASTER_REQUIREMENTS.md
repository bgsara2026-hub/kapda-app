# MASTER REQUIREMENTS — Kapda App

Scope: focused Fabric Management Module, not a full ERP. No dashboard. Main navigation has exactly four items: Fabric Register, Supplier, Settings, About.

## Branding
- Sidebar/app header: “Kapda App”.
- Directly beneath: “Created by Murtaza” in smaller text.
- Owner's logo appears beside the name.
- About page repeats the full owner branding/profile presentation with owner's photo and logo.
- Current starter uses placeholders. User may provide the actual logo and owner photo later; replace placeholders without redesigning the approved layout.

## Search — required everywhere
- Fabric Register has a main search.
- Search by partial/full Fabric ID, fabric code, fabric name, category, supplier, book/page, and relevant party/tailor history.
- Search inside relevant result lists where useful.
- Every long dropdown/list must be searchable: supplier, tailor, supervisor, category, fabric, and other long lists.
- Instant matching while typing; case-insensitive partial/prefix matching. Example: `S` returns names starting with S; `SA` returns SA matches; partial text in a fabric name returns matching fabrics; entering a code or numeric ID finds that record.
- Matching results appear immediately and remain scrollable. Keyboard selection and clear-search affordance should be supported.
- Do not force users to scroll long unfiltered lists.

## Main navigation and sections
### Fabric Register
Tabs: Fabric Accounts, Fabric IN, Fabric OUT, Inventory & Ledger, Bulk Import / Export.
Toolbar: New Fabric, Edit Fabric, Bulk Import/Export, inventory controls and IN/OUT access. Search belongs inside Fabric Register, not as a new top-level menu.
### Supplier
Subsections: Supplier, Tailor, Supervisor, Category Management. Supplier/Tailor/Supervisor are separate role types and separate code sequences (SUP-001, TLR-001, SV-001).
Party fields: code, name, phone 1/2, type, company, country, city/market/area, complete address, optional remarks. Company branches are distinct records; purchases reference exact branch.
Category fields: category name, season, remarks. Category selected from managed list, not free text.
### Settings
Login password, separate Editing Password, backup/restore, preferences.
### About
Owner name/photo/logo and app information.

## Login and editing security
- Login at app start.
- Never show default password or password hint beneath login input.
- Login password change in Settings.
- Forgotten password recovery behavior requested with master recovery credential `murtaza001`; do not store plaintext. Design a secure verifier/recovery flow while preserving user-facing requirement.
- Editing Password is separate and configurable.
- Editing protected records/sub-ledger entries requires Editing Password.
- Do not expose old password.

## Fabric Account
- Auto-generated unique month-based Fabric ID; exact display format requires confirmation before coding.
- Fields: Fabric Code, Fabric Name, Category, default Supplier, Book Number, Page Number, Remarks, creation date, initial purchase price.
- At least 3 photos required at account creation. Store optimized files in persistent attachment folder outside install folder; thumbnails and click-to-enlarge viewer.
- Newly created account at top; recently used accounts follow.
- Account opens full-screen separate page; close returns to register.
- Account page: total IN/OUT/current balance, total rolls, ledger history, photos, supplier/purchase details and date filters.
- Account edit is separate action; include photos and price details.
- Price history retained; each new price creates history entry.
- Register and account page date filters.

## Fabric IN
- Independent Fabric IN action, not a separate Purchase/Stock Receiving module.
- Header: Bill Number, Date, Supplier branch, Book Number, Page Number, Remarks, Entry By.
- Multiple fabric lines per bill, each posting to its own Fabric Account.
- Line: Fabric, Company, Colour, Rack Location, Rolls, Unit (Yard/Meter), Quantity, rate/price.
- Entry By selected from Supplier/Tailor/Supervisor records and separate from actual supplier.
- Save updates account stock, inventory, ledger and supplier history.
- Unit chosen once per quantity; do not show separate yard and meter quantity inputs.
- Rate basis is unresolved; do not invent.

## Fabric OUT / issue / Masgal
- Independent Fabric OUT action; no separate Masgal/Fabric Sale menu.
- Header: Issue Voucher Number, Date, Tailor, Book Number, Page Number, Remarks/Instructions, Entry By.
- Multiple fabric lines per voucher.
- Preserve Tailor, Code, Delivery Signature, Receiver Signature, optional instructions/remarks.
- Entry By separate from receiving Tailor.
- Save decreases stock and records tailor history.
- Block issue above available stock.
- Rate basis unresolved; do not invent.

## Inventory and Ledger
- Roll quantity is primary debit/credit/balance; Yard/Meter is secondary quantity.
- Show roll totals and yard/meter totals separately; never convert Yard to Meter without approved conversion factor.
- Full-page ledger with From Date, To Date and explicit Search button; filter applies only on click.
- Columns: Date, Bill/Voucher, Party, Entry By/Supervisor, Debit, Credit, Running Balance, Rate/Price, Quantity + Unit, Book/Page.
- No separate IN/OUT text columns.
- Search/filter by party, supplier, tailor, period, unit.
- Copy results option.
- Fabric account search by ID, name, category, supplier, book/page, tailor.
- Debit/credit orientation and mixed-unit balance semantics unresolved; ask user before implementing those calculations.

## Bulk Import / Export
- Excel templates for Fabric IN, Fabric OUT and combined master.
- Preview and validate before save.
- Duplicate Bill/Voucher detection at whole-document level; duplicate document/rows clearly flagged; skip duplicate documents, never overwrite.
- Atomic import (all eligible document lines commit together).
- Master export includes all accounts and complete transaction history, not only filtered view.
- Date/month/year/custom range exports/backups.
- Append must deduplicate by Bill/Voucher ID and Transaction ID; include opening/carry-forward balance and account references.
- Overwrite only after preview and explicit confirmation.

## Backup and restore — approved direction
- Excel Emergency Backup and complete USB App Backup/Restore are part of the main app phase.
- Complete backup includes database, accounts, full history, IN/OUT, parties, ledger, price history, settings and photos/attachments.
- Restore validates package and requires explicit confirmation; never silently overwrite current data.
- Excel emergency backup includes all accounts/current stock/full IN/OUT history, parties, bill/voucher, date, quantity/unit, rate, balance, book/page and ledger; photos are in complete app backup.
- Backup/restore must be tested on another PC or clean test profile before calling complete.
- OneDrive-ready architecture from start. OneDrive manual sync, automatic backup and backup history are a later phase.
- Proposed OneDrive behavior: Manual Sync Now; automatic check at 24-hour interval and app close; upload only changed/new backup payload where safe; pending retry when offline; show last sync/status.
- Daily/monthly/yearly history; proposed retention daily 15 days, monthly 12 months, yearly long-term. Retention/deletion policy must be implemented conservatively and must never delete the only known-good backup.
- OneDrive authentication via Microsoft authorization, not raw email/password collection.
- This is backup/restore across replacement PCs, not simultaneous multi-PC live sync.

## Edit safety
- Every edit page has X close with Save / Don't Save / Cancel.
- Double-click editable records asks Editing Password.
- Corrections to historical transactions preserve audit trail and recalculate derived balances.
- Never silently rewrite original historical transaction.
