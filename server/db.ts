import fs from 'fs';
import path from 'path';
import initSqlJs, { Database } from 'sql.js';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.resolve(DATA_DIR, 'studio.db');

let dbInstance: Database | null = null;

function persistDb(db: Database): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const binary = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(binary));
}

export async function getDb(): Promise<Database> {
  if (dbInstance) return dbInstance;

  const SQL = await initSqlJs({
    locateFile: (file: string) =>
      path.resolve(process.cwd(), 'node_modules/sql.js/dist', path.basename(file)),
  });

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
  }

  dbInstance.run(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      aspect_ratio TEXT NOT NULL,
      theme_id TEXT NOT NULL,
      slide_count INTEGER NOT NULL DEFAULT 1,
      data_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  dbInstance.run(`
    CREATE TABLE IF NOT EXISTS preferences (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  persistDb(dbInstance);
  return dbInstance;
}

export interface ProjectSummary {
  id: string;
  title: string;
  aspectRatio: string;
  themeId: string;
  slideCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface StoredProject extends ProjectSummary {
  dataJson: string;
}

export async function listProjects(): Promise<ProjectSummary[]> {
  const db = await getDb();
  const stmt = db.prepare(
    'SELECT id, title, aspect_ratio, theme_id, slide_count, created_at, updated_at FROM projects ORDER BY updated_at DESC LIMIT 50'
  );
  const rows: ProjectSummary[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as Record<string, unknown>;
    rows.push({
      id: String(row.id),
      title: String(row.title),
      aspectRatio: String(row.aspect_ratio),
      themeId: String(row.theme_id),
      slideCount: Number(row.slide_count),
      createdAt: String(row.created_at),
      updatedAt: String(row.updated_at),
    });
  }
  stmt.free();
  return rows;
}

export async function listProjectsWithData(): Promise<StoredProject[]> {
  const db = await getDb();
  const stmt = db.prepare(
    'SELECT id, title, aspect_ratio, theme_id, slide_count, data_json, created_at, updated_at FROM projects ORDER BY updated_at DESC LIMIT 200'
  );
  const rows: StoredProject[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as Record<string, unknown>;
    rows.push({
      id: String(row.id),
      title: String(row.title),
      aspectRatio: String(row.aspect_ratio),
      themeId: String(row.theme_id),
      slideCount: Number(row.slide_count),
      dataJson: String(row.data_json),
      createdAt: String(row.created_at),
      updatedAt: String(row.updated_at),
    });
  }
  stmt.free();
  return rows;
}

export async function getProject(id: string): Promise<StoredProject | null> {
  const db = await getDb();
  const stmt = db.prepare(
    'SELECT id, title, aspect_ratio, theme_id, slide_count, data_json, created_at, updated_at FROM projects WHERE id = ?'
  );
  stmt.bind([id]);
  let result: StoredProject | null = null;
  if (stmt.step()) {
    const row = stmt.getAsObject() as Record<string, unknown>;
    result = {
      id: String(row.id),
      title: String(row.title),
      aspectRatio: String(row.aspect_ratio),
      themeId: String(row.theme_id),
      slideCount: Number(row.slide_count),
      dataJson: String(row.data_json),
      createdAt: String(row.created_at),
      updatedAt: String(row.updated_at),
    };
  }
  stmt.free();
  return result;
}

export async function upsertProject(project: {
  id: string;
  title: string;
  aspectRatio: string;
  themeId: string;
  slideCount: number;
  dataJson: string;
}): Promise<ProjectSummary> {
  const db = await getDb();
  const now = new Date().toISOString();
  const existing = await getProject(project.id);
  const createdAt = existing?.createdAt ?? now;

  db.run(
    `INSERT INTO projects (id, title, aspect_ratio, theme_id, slide_count, data_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       title = excluded.title,
       aspect_ratio = excluded.aspect_ratio,
       theme_id = excluded.theme_id,
       slide_count = excluded.slide_count,
       data_json = excluded.data_json,
       updated_at = excluded.updated_at`,
    [
      project.id,
      project.title,
      project.aspectRatio,
      project.themeId,
      project.slideCount,
      project.dataJson,
      createdAt,
      now,
    ]
  );

  persistDb(db);
  return {
    id: project.id,
    title: project.title,
    aspectRatio: project.aspectRatio,
    themeId: project.themeId,
    slideCount: project.slideCount,
    createdAt,
    updatedAt: now,
  };
}

export async function deleteProject(id: string): Promise<boolean> {
  const db = await getDb();
  db.run('DELETE FROM projects WHERE id = ?', [id]);
  persistDb(db);
  return true;
}

export async function getPreferences(): Promise<Record<string, string>> {
  const db = await getDb();
  const stmt = db.prepare('SELECT key, value FROM preferences');
  const prefs: Record<string, string> = {};
  while (stmt.step()) {
    const row = stmt.getAsObject() as Record<string, unknown>;
    prefs[String(row.key)] = String(row.value);
  }
  stmt.free();
  return prefs;
}

export async function setPreference(key: string, value: string): Promise<void> {
  const db = await getDb();
  db.run(
    `INSERT INTO preferences (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    [key, value]
  );
  persistDb(db);
}
