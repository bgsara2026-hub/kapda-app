# Kapda App — Tauri Starter

This is a starter project and implementation handoff package, NOT a finished app.

## Stack
- Tauri 2 desktop shell
- Vite + TypeScript frontend
- Rust backend
- SQLite database in the OS application-data directory
- Attachments stored separately from the installation directory

## Run
Install Node.js LTS, Rust and Tauri platform prerequisites, then:
1. `npm install`
2. `npm run tauri dev`
3. Build: `npm run tauri build`

Read all files in `docs/` before implementation. The original starter ZIP must remain unchanged; work on a copy and keep Bolt's output as a separate ZIP.

Safety: never delete/reset user data, never store the live database in the install folder, never store passwords in plaintext, and never claim backup/restore works until a real restore test passes.
