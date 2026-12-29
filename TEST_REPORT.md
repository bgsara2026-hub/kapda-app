# TEST REPORT

Status: NOT RUN.

This package has not been installed, built, launched or tested in a Windows Tauri environment in this session. The UI shell is a starter scaffold only. All data-entry, search-to-database, backup, restore, Excel and OneDrive behaviors remain implementation tasks until implemented and verified.

Required tests:
- `npm install`
- `npm run build`
- `npm run tauri dev`
- `npm run tauri build`
- Test all four navigation sections and every sub-tab.
- Test prefix/partial/code/numeric search against real records and large lists.
- Test login/edit password separation and recovery.
- Test voucher atomicity, stock validation and ledger recalculation.
- Test Excel duplicate detection and import rollback.
- Test complete backup/restore including photos on a clean profile/second PC.
