import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getCourseById, getDatabase, getShortlistedCourses } from "@/lib/db";
import { errorResponse, readJsonObject, stringValue } from "@/lib/http";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to view your shortlist.", 401);
  }

  return NextResponse.json({ courses: getShortlistedCourses(user.id) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to save courses.", 401);
  }

  const body = await readJsonObject(request);
  const courseId = stringValue(body?.courseId);
  if (!courseId || !getCourseById(courseId)) {
    return errorResponse("Choose a valid course.", 400);
  }

  getDatabase()
    .prepare(
      "INSERT OR IGNORE INTO shortlists (user_id, course_id, created_at) VALUES (?, ?, ?)",
    )
    .run(user.id, courseId, Date.now());
  return NextResponse.json({ success: true });
}

export async function DELETE(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to update your shortlist.", 401);
  }

  const courseId = request.nextUrl.searchParams.get("courseId")?.trim() ?? "";
  if (!courseId) {
    return errorResponse("A course ID is required.", 400);
  }

  getDatabase()
    .prepare("DELETE FROM shortlists WHERE user_id = ? AND course_id = ?")
    .run(user.id, courseId);
  return NextResponse.json({ success: true });
}
