import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { parseCourseInput } from "@/lib/course-input";
import { getDatabase } from "@/lib/db";
import { errorResponse, readJsonObject } from "@/lib/http";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in as an admin.", 401);
  }
  if (user.role !== "admin") {
    return errorResponse("Admin access is required.", 403);
  }

  const { id } = await context.params;
  const body = await readJsonObject(request);
  const course = body ? parseCourseInput(body) : null;
  if (!course) {
    return errorResponse(
      "Enter valid course details and an official HTTP(S) source URL.",
      400,
    );
  }

  const result = getDatabase()
    .prepare(
      `UPDATE courses SET
        title = ?, university = ?, city = ?, field = ?, degree_level = ?,
        language = ?, duration_months = ?, tuition_note = ?, source_url = ?, is_demo = 0
       WHERE id = ?`,
    )
    .run(
      course.title,
      course.university,
      course.city,
      course.field,
      course.degreeLevel,
      course.language,
      course.durationMonths,
      course.tuitionNote,
      course.sourceUrl,
      id,
    );

  if (result.changes === 0) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in as an admin.", 401);
  }
  if (user.role !== "admin") {
    return errorResponse("Admin access is required.", 403);
  }

  const { id } = await context.params;
  const result = getDatabase()
    .prepare("DELETE FROM courses WHERE id = ?")
    .run(id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
