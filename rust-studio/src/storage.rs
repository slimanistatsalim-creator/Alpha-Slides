use std::path::Path;
use rusqlite::{params, Connection};
use crate::presentation::Presentation;
use crate::StudioResult;

pub struct ProjectStore {
    conn: Connection,
}

impl ProjectStore {
    pub fn open(db_path: &Path) -> StudioResult<Self> {
        let conn = Connection::open(db_path)?;
        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS projects (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                data_json TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS preferences (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            );",
        )?;
        Ok(Self { conn })
    }

    pub fn save_presentation(&self, pres: &Presentation) -> StudioResult<()> {
        let json = serde_json::to_string(pres)?;
        self.conn.execute(
            "INSERT INTO projects (id, title, data_json, updated_at)
             VALUES (?1, ?2, ?3, ?4)
             ON CONFLICT(id) DO UPDATE SET
               title = excluded.title,
               data_json = excluded.data_json,
               updated_at = excluded.updated_at",
            params![pres.id, pres.title, json, pres.updated_at],
        )?;
        Ok(())
    }

    pub fn load_presentation(&self, id: &str) -> StudioResult<Option<Presentation>> {
        let mut stmt = self
            .conn
            .prepare("SELECT data_json FROM projects WHERE id = ?1")?;
        let mut rows = stmt.query(params![id])?;
        if let Some(row) = rows.next()? {
            let json: String = row.get(0)?;
            let pres: Presentation = serde_json::from_str(&json)?;
            Ok(Some(pres))
        } else {
            Ok(None)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use tempfile::NamedTempFile;

    #[test]
    fn round_trips_presentation_in_sqlite() {
        let tmp = NamedTempFile::new().unwrap();
        let store = ProjectStore::open(tmp.path()).unwrap();
        let pres = Presentation::new("SQLite Test Deck");
        store.save_presentation(&pres).unwrap();
        let loaded = store.load_presentation(&pres.id).unwrap().unwrap();
        assert_eq!(loaded.title, "SQLite Test Deck");
    }
}
