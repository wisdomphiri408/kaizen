// lib/database.ts
import type { SQLiteDatabase } from "expo-sqlite";

export async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY NOT NULL,
      full_name TEXT,
      avatar_url TEXT,
      local_avatar_uri TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export async function getLocalProfile(db: SQLiteDatabase, userId: string) {
  return db.getFirstAsync("SELECT * FROM profiles WHERE id = ?", [userId]);
}
