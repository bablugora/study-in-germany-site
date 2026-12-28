import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { errorResponse, readJsonObject } from "@/lib/http";
import { isInquiryStatus } from "@/lib/visa-services";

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
  if (!body || !isInquiryStatus(body.status)) {
    return errorResponse("Choose a valid enquiry status.", 400);
  }

  const result = getDatabase()
    .prepare("UPDATE inquiries SET status = ? WHERE id = ?")
    .run(body.status, id);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
