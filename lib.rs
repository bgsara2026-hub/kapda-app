use rusqlite::Connection;
use std::{fs, path::PathBuf};
use tauri::Manager;

fn app_data_paths(app: &tauri::AppHandle) -> Result<(PathBuf, PathBuf), String> {
    let root = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let attachments = root.join("attachments");
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    fs::create_dir_all(&attachments).map_err(|e| e.to_string())?;
    Ok((root.join("kapda.sqlite3"), attachments))
}

#[tauri::command]
fn initialize_database(app: tauri::AppHandle) -> Result<String, String> {
    let (db_path, _attachments) = app_data_paths(&app)?;
    let conn = Connection::open(db_path).map_err(|e| e.to_string())?;
    conn.execute_batch("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;")
        .map_err(|e| e.to_string())?;
    conn.execute_batch(
        "CREATE TABLE IF NOT EXISTS app_meta (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );"
    ).map_err(|e| e.to_string())?;
    Ok("SQLite data folder initialized (starter schema only)".to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![initialize_database])
        .run(tauri::generate_context!())
        .expect("error while running Kapda App");
}
