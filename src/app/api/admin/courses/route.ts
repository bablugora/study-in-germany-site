import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { parseCourseInput } from "@/lib/course-input";
import { getDatabase, listCourses } from "@/lib/db";
import { errorResponse, readJsonObject } from "@/lib/http";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) {
    return { error: errorResponse("Sign in as an admin.", 401) };
  }
  if (user.role !== "admin") {
    return { error: errorResponse("Admin access is required.", 403) };
  }
  return { user };
}

export async function GET() {
  const access = await requireAdmin();
  if (access.error) {
    return access.error;
  }

  return NextResponse.json({ courses: listCourses({}) });
}

export async function POST(request: Request) {
  const access = await requireAdmin();
  if (access.error) {
    return access.error;
  }

  const body = await readJsonObject(request);
  const course = body ? parseCourseInput(body) : null;
  if (!course) {
    return errorResponse(
      "Enter valid course details and an official HTTP(S) source URL.",
      400,
    );
  }

  const id = randomUUID();
  getDatabase()
    .prepare(
      `INSERT INTO courses (
        id, title, university, city, field, degree_level, language,
        duration_months, tuition_note, source_url, is_demo, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)`,
    )
    .run(
      id,
      course.title,
      course.university,
      course.city,
      course.field,
      course.degreeLevel,
      course.language,
      course.durationMonths,
      course.tuitionNote,
      course.sourceUrl,
      Date.now(),
    );

  return NextResponse.json({ success: true, id }, { status: 201 });
}
