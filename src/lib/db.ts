import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync, type SQLOutputValue } from "node:sqlite";

export type Course = {
  id: string;
  title: string;
  university: string;
  city: string;
  field: string;
  degreeLevel: string;
  language: string;
  durationMonths: number;
  tuitionNote: string;
  sourceUrl: string;
  isDemo: boolean;
};

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
};

export type ApplicationStatus =
  | "researching"
  | "preparing"
  | "applied"
  | "decision";

export const applicationStatuses: ApplicationStatus[] = [
  "researching",
  "preparing",
  "applied",
  "decision",
];

export type ApplicationRecord = {
  id: string;
  status: ApplicationStatus;
  note: string;
  createdAt: number;
  updatedAt: number;
  course: Course;
};

type DbRow = Record<string, SQLOutputValue>;

const demoCourses = [
  {
    id: "sample-sustainable-computing",
    title: "MSc Sustainable Computing",
    university: "Example Technical University",
    city: "Sample City",
    field: "Engineering & technology",
    degreeLevel: "Master's",
    language: "English",
    durationMonths: 24,
    tuitionNote: "Demo record — verify fees with the university",
    sourceUrl: "",
  },
  {
    id: "sample-data-science",
    title: "MSc Data Science",
    university: "Demo University of Applied Sciences",
    city: "Example City",
    field: "Data & natural sciences",
    degreeLevel: "Master's",
    language: "English",
    durationMonths: 24,
    tuitionNote: "Demo record — verify fees with the university",
    sourceUrl: "",
  },
  {
    id: "sample-international-management",
    title: "MA International Management",
    university: "Sample School of Business",
    city: "Demo Town",
    field: "Business & management",
    degreeLevel: "Master's",
    language: "English",
    durationMonths: 18,
    tuitionNote: "Demo record — verify fees with the university",
    sourceUrl: "",
  },
  {
    id: "sample-renewable-energy",
    title: "MSc Renewable Energy Systems",
    university: "Example University of Technology",
    city: "Sample City",
    field: "Engineering & technology",
    degreeLevel: "Master's",
    language: "English",
    durationMonths: 24,
    tuitionNote: "Demo record — verify fees with the university",
    sourceUrl: "",
  },
  {
    id: "sample-life-sciences",
    title: "MSc Molecular Life Sciences",
    university: "Demo Research University",
    city: "Example City",
    field: "Data & natural sciences",
    degreeLevel: "Master's",
    language: "English",
    durationMonths: 24,
    tuitionNote: "Demo record — verify fees with the university",
    sourceUrl: "",
  },
];

const DB_SCHEMA_VERSION = 2;

const globalForDb = globalThis as typeof globalThis & {
  wegweiserDatabase?: DatabaseSync;
  wegweiserSchemaVersion?: number;
};

function mapCourse(row: DbRow): Course {
  return {
    id: String(row.id),
    title: String(row.title),
    university: String(row.university),
    city: String(row.city),
    field: String(row.field),
    degreeLevel: String(row.degree_level),
    language: String(row.language),
    durationMonths: Number(row.duration_months),
    tuitionNote: String(row.tuition_note),
    sourceUrl: String(row.source_url ?? ""),
    isDemo: Number(row.is_demo) === 1,
  };
}

function initializeDatabase(database: DatabaseSync) {
  database.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      university TEXT NOT NULL,
      city TEXT NOT NULL,
      field TEXT NOT NULL,
      degree_level TEXT NOT NULL,
      language TEXT NOT NULL,
      duration_months INTEGER NOT NULL,
      tuition_note TEXT NOT NULL,
      source_url TEXT NOT NULL DEFAULT '',
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS shortlists (
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'researching'
        CHECK (status IN ('researching', 'preparing', 'applied', 'decision')),
      note TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      UNIQUE (user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      service TEXT NOT NULL DEFAULT 'General question',
      message TEXT NOT NULL,
      consent_at INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'contacted', 'consultation_booked', 'qualified', 'closed')),
      created_at INTEGER NOT NULL
    );
  `);

  const inquiryColumns = new Set(
    database
      .prepare("PRAGMA table_info(inquiries)")
      .all()
      .map((column) => String(column.name)),
  );
  if (!inquiryColumns.has("phone")) {
    database.exec("ALTER TABLE inquiries ADD COLUMN phone TEXT NOT NULL DEFAULT ''");
  }
  if (!inquiryColumns.has("service")) {
    database.exec(
      "ALTER TABLE inquiries ADD COLUMN service TEXT NOT NULL DEFAULT 'General question'",
    );
  }
  if (!inquiryColumns.has("status")) {
    database.exec(
      "ALTER TABLE inquiries ADD COLUMN status TEXT NOT NULL DEFAULT 'new'",
    );
  }
  if (!inquiryColumns.has("consent_at")) {
    database.exec(
      "ALTER TABLE inquiries ADD COLUMN consent_at INTEGER NOT NULL DEFAULT 0",
    );
  }

  const insertCourse = database.prepare(`
    INSERT OR IGNORE INTO courses (
      id, title, university, city, field, degree_level, language,
      duration_months, tuition_note, source_url, is_demo, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);
  const now = Date.now();

  for (const course of demoCourses) {
    insertCourse.run(
      course.id,
      course.title,
      course.university,
      course.city,
      course.field,
      course.degreeLevel,
      course.language,
      course.durationMonths,
      course.tuitionNote,
      course.sourceUrl,
      now,
    );
  }
}

export function getDatabase() {
  if (globalForDb.wegweiserDatabase) {
    if (globalForDb.wegweiserSchemaVersion !== DB_SCHEMA_VERSION) {
      initializeDatabase(globalForDb.wegweiserDatabase);
      globalForDb.wegweiserSchemaVersion = DB_SCHEMA_VERSION;
    }
    return globalForDb.wegweiserDatabase;
  }

  const directory = join(process.cwd(), "data");
  mkdirSync(directory, { recursive: true });
  const database = new DatabaseSync(join(directory, "wegweiser.sqlite"));
  initializeDatabase(database);
  globalForDb.wegweiserDatabase = database;
  globalForDb.wegweiserSchemaVersion = DB_SCHEMA_VERSION;
  return database;
}

export function mapCourseRow(row: DbRow | undefined): Course | null {
  return row ? mapCourse(row) : null;
}

export function listCourses(filters: {
  query?: string;
  field?: string;
  language?: string;
}) {
  const clauses: string[] = [];
  const values: string[] = [];

  if (filters.query) {
    clauses.push(
      "(LOWER(title || ' ' || university || ' ' || city || ' ' || field) LIKE ?)",
    );
    values.push(`%${filters.query.trim().toLowerCase()}%`);
  }

  if (filters.field) {
    clauses.push("field = ?");
    values.push(filters.field);
  }

  if (filters.language) {
    clauses.push("language = ?");
    values.push(filters.language);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = getDatabase()
    .prepare(
      `SELECT * FROM courses ${where} ORDER BY university, title LIMIT 100`,
    )
    .all(...values);

  return rows.map((row) => mapCourse(row));
}

export function getCourseById(id: string) {
  const row = getDatabase()
    .prepare("SELECT * FROM courses WHERE id = ?")
    .get(id);
  return mapCourseRow(row);
}

export function getShortlistedCourses(userId: string) {
  const rows = getDatabase()
    .prepare(
      `SELECT courses.*
       FROM shortlists
       JOIN courses ON courses.id = shortlists.course_id
       WHERE shortlists.user_id = ?
       ORDER BY shortlists.created_at DESC`,
    )
    .all(userId);
  return rows.map((row) => mapCourse(row));
}

export function getApplications(userId: string): ApplicationRecord[] {
  const rows = getDatabase()
    .prepare(
      `SELECT
         applications.id AS application_id,
         applications.status AS application_status,
         applications.note AS application_note,
         applications.created_at AS application_created_at,
         applications.updated_at AS application_updated_at,
         courses.*
       FROM applications
       JOIN courses ON courses.id = applications.course_id
       WHERE applications.user_id = ?
       ORDER BY applications.updated_at DESC`,
    )
    .all(userId);

  return rows.map((row) => ({
    id: String(row.application_id),
    status: applicationStatuses.includes(
      String(row.application_status) as ApplicationStatus,
    )
      ? (String(row.application_status) as ApplicationStatus)
      : "researching",
    note: String(row.application_note ?? ""),
    createdAt: Number(row.application_created_at),
    updatedAt: Number(row.application_updated_at),
    course: mapCourse(row),
  }));
}

export function isApplicationStatus(value: unknown): value is ApplicationStatus {
  return (
    typeof value === "string" &&
    applicationStatuses.includes(value as ApplicationStatus)
  );
}

export function getPublicUserById(id: string): PublicUser | null {
  const row = getDatabase()
    .prepare("SELECT id, name, email, role FROM users WHERE id = ?")
    .get(id);
  if (!row) {
    return null;
  }

  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role: row.role === "admin" ? "admin" : "student",
  };
}
