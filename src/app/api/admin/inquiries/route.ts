import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDatabase } from "@/lib/db";
import { errorResponse } from "@/lib/http";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return errorResponse("Sign in as an admin.", 401);
  }
  if (user.role !== "admin") {
    return errorResponse("Admin access is required.", 403);
  }

  const inquiries = getDatabase()
    .prepare(
      `SELECT id, name, email, phone, service, message, status,
              consent_at AS consentAt,
              created_at AS createdAt
       FROM inquiries
       ORDER BY created_at DESC
       LIMIT 200`,
    )
    .all();

  return NextResponse.json({ inquiries });
}
