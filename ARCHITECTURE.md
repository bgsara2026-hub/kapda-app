# ARCHITECTURE

## Target structure
- Tauri 2 + Rust backend.
- Vite + TypeScript frontend, modular by feature.
- SQLite via Rust; schema migrations versioned and repeatable.
- App database in OS app-data directory, never install directory.
- Attachments/photos in a persistent sibling folder under app-data, referenced by database IDs/relative managed paths.
- Backup service isolated from business modules.
- Excel import/export service isolated from UI.
- Search service supports indexed prefix/partial matching; use parameterized SQL and indexes.
- Password verifier uses a modern password hashing algorithm and OS-appropriate protection for recovery secrets; no plaintext credentials.

## Data durability
- Transactions for multi-line vouchers and imports.
- Foreign keys enabled.
- WAL mode may be used locally; backup must use SQLite backup API or a verified closed/checkpointed snapshot strategy, never casually copy a live database file while WAL is active.
- Versioned migrations with pre-migration backup.
- Restore validates package manifest, schema version, checksums and attachments before replacing/merging data.
- Keep a last-known-good backup and never overwrite the only backup.

## Cloud-ready boundary
Create a provider-neutral backup interface (create snapshot, validate, list, upload, download, restore). OneDrive adapter is a later phase using Microsoft authorization. No live database file synchronization through OneDrive.
