import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getDatabase, getPublicUserById, type PublicUser } from "@/lib/db";

const SESSION_COOKIE = "wegweiser_session";
const SESSION_LENGTH_MS = 14 * 24 * 60 * 60 * 1000;

type CredentialRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  password_hash: string;
};

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function derivePassword(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, (error, key) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(key);
    });
  });
}

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derivePassword(password, salt);
  return `${salt}:${key.toString("hex")}`;
}

async function passwordMatches(password: string, storedHash: string) {
  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) {
    return false;
  }

  const expected = Buffer.from(expectedHex, "hex");
  const actual = await derivePassword(password, salt);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function createUser(name: string, email: string, password: string) {
  const database = getDatabase();
  const existing = database
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(email);

  if (existing) {
    return null;
  }

  const id = randomUUID();
  const passwordHash = await hashPassword(password);
  database
    .prepare(
      "INSERT INTO users (id, name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, 'student', ?)",
    )
    .run(id, name, email, passwordHash, Date.now());

  return getPublicUserById(id);
}

export async function verifyCredentials(email: string, password: string) {
  const row = getDatabase()
    .prepare(
      "SELECT id, name, email, role, password_hash FROM users WHERE email = ?",
    )
    .get(email) as CredentialRow | undefined;

  if (!row || !(await passwordMatches(password, row.password_hash))) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role === "admin" ? "admin" : "student",
  } satisfies PublicUser;
}

export function attachSession(response: NextResponse, userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_LENGTH_MS;
  const database = getDatabase();
  database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
  database
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(hashToken(token), userId, expiresAt);

  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    maxAge: SESSION_LENGTH_MS / 1000,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  const row = getDatabase()
    .prepare(
      `SELECT users.id
       FROM sessions
       JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .get(hashToken(token), Date.now());

  return row ? getPublicUserById(String(row.id)) : null;
}

export async function clearSession(response: NextResponse) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    getDatabase()
      .prepare("DELETE FROM sessions WHERE token_hash = ?")
      .run(hashToken(token));
  }

  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    maxAge: 0,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
