import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("galeria.db");

export function initDatabase() {
  db.execSync(`
    PRAGMA journal_mode = WAL;
    
    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      image_uri TEXT NOT NULL,
      latitude REAL,
      longitude REAL,
      created_at TEXT NOT NULL
    );
  `);
  
  console.log("✅ Banco de dados inicializado com sucesso!");
}