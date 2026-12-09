import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { env } from '../config.js';

const moduleDir = dirname(fileURLToPath(import.meta.url));
const defaultDbPath = resolve(moduleDir, '../../data/portfolio.db');
const resolvedDbPath = env.dbPath && env.dbPath.trim().length > 0 ? env.dbPath : defaultDbPath;

mkdirSync(dirname(resolvedDbPath), { recursive: true });

export const databaseFile = resolvedDbPath;
export const db = new DatabaseSync(resolvedDbPath);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function transaction<T>(run: () => T): T {
  db.exec('BEGIN');
  try {
    const result = run();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // Ignore rollback failures; surface the original error.
    }
    throw error;
  }
}
