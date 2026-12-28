import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getApplications, getCourseById, getDatabase } from "@/lib/db";
import { errorResponse, readJsonObject, stringValue } from "@/lib/http";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to view your application tracker.", 401);
  }

  return NextResponse.json({ applications: getApplications(user.id) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to track applications.", 401);
  }

  const body = await readJsonObject(request);
  const courseId = stringValue(body?.courseId);
  if (!courseId || !getCourseById(courseId)) {
    return errorResponse("Choose a valid course.", 400);
  }

  const now = Date.now();
  getDatabase()
    .prepare(
      `INSERT OR IGNORE INTO applications
       (id, user_id, course_id, status, note, created_at, updated_at)
       VALUES (?, ?, ?, 'researching', '', ?, ?)`,
    )
    .run(randomUUID(), user.id, courseId, now, now);

  return NextResponse.json(
    { applications: getApplications(user.id) },
    { status: 201 },
  );
}
