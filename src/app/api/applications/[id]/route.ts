import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDatabase, isApplicationStatus } from "@/lib/db";
import { errorResponse, readJsonObject, stringValue } from "@/lib/http";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to update your applications.", 401);
  }

  const { id } = await context.params;
  const body = await readJsonObject(request);
  if (!body) {
    return errorResponse("Please send valid JSON.", 400);
  }

  const status = body.status;
  const note = stringValue(body.note);
  if (!isApplicationStatus(status) || note.length > 500) {
    return errorResponse("Choose a valid status and a note under 500 characters.", 400);
  }

  const result = getDatabase()
    .prepare(
      "UPDATE applications SET status = ?, note = ?, updated_at = ? WHERE id = ? AND user_id = ?",
    )
    .run(status, note, Date.now(), id, user.id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in to remove applications.", 401);
  }

  const { id } = await context.params;
  const result = getDatabase()
    .prepare("DELETE FROM applications WHERE id = ? AND user_id = ?")
    .run(id, user.id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
