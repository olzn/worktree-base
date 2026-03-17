import Database from 'better-sqlite3';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');

function resolveDbPath(): string {
  if (process.env.DB_PATH) return process.env.DB_PATH;
  const localDb = path.join(projectRoot, 'app.db');
  if (fs.existsSync(localDb)) return localDb;
  // No local DB — copy from main worktree so we start with real data
  try {
    const gitCommon = execSync('git rev-parse --path-format=absolute --git-common-dir', { cwd: projectRoot, encoding: 'utf-8' }).trim();
    const mainDb = path.join(path.dirname(gitCommon), 'app.db');
    if (fs.existsSync(mainDb)) {
      fs.copyFileSync(mainDb, localDb);
      for (const ext of ['-wal', '-shm']) {
        if (fs.existsSync(mainDb + ext)) fs.copyFileSync(mainDb + ext, localDb + ext);
      }
      console.log(`Copied database from main worktree: ${mainDb}`);
    }
  } catch {}
  return localDb;
}

export const db = new Database(resolveDbPath());

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
