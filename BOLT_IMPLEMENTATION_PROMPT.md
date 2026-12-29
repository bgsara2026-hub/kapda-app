# BOLT IMPLEMENTATION PROMPT — KAPDA APP

You are implementing the Kapda App Fabric Management Module from this project ZIP. First read README and every document in docs/. These documents are the project source of truth.

## Non-negotiable
- Do not add features not listed. Ask the owner before proposing/adding anything new.
- Do not remove/change locked requirements.
- Do not call this a full ERP.
- Do not create a dashboard or extra top-level navigation.
- Protect data: no database reset/drop, no destructive seed, no silent overwrite.
- Keep Tauri 2 + Rust + SQLite. Do not switch to Electron or another stack.
- Keep modular files. Do not put the entire app in one file.
- Do not fake working buttons/forms. Every implemented action must persist and reload real data.
- Update HANDOVER.md, PROGRESS_TRACKER.md, CHANGELOG.md and TEST_REPORT.md after each completed phase.
- Keep an untouched copy of the starter ZIP; output a separate complete project ZIP.

## Required branding
Sidebar shows “Kapda App”; directly below in smaller text “Created by Murtaza”; owner's logo beside the text. About page displays the same full branding plus owner photo. Use clearly named replaceable image assets/placeholders until the owner provides real files. Do not add “Fabric Management” under the app name.

## Search behavior
Implement reusable searchable dropdown/list component and indexed search.
- All long lists/dropdowns: fabric, supplier, tailor, supervisor, category and any other long list.
- Search as user types, case-insensitive.
- Prefix/partial name, code, and numeric ID matching. `S` finds S-starting names; `SA` finds SA; entering partial fabric name finds fabric; entering code/number finds exact or partial code/ID.
- Show matching names immediately; result list remains scrollable; support keyboard navigation/selection and clear.
- Fabric Register main search covers ID, code, name, category, supplier, book/page and relevant party history.
- Never leave long unsearchable dropdowns.

## Execution sequence
Follow phases in docs/IMPLEMENTATION_PLAN.md. Before implementing unresolved business logic (rates, debit/credit semantics, mixed-unit balance, ID format, voucher uniqueness, multiple suppliers per IN voucher), stop and request owner decision rather than inventing rules. Continue independent approved tasks while waiting where safe.

## Delivery
Provide a working desktop app, source code and complete project ZIP. Include commands to run/build on Windows. Report exact tests run and results. Explicitly list anything not implemented. Never claim production-ready until the real backup/restore including attachments is tested.
