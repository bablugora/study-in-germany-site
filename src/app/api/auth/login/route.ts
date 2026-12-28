import { NextResponse } from "next/server";
import { attachSession, verifyCredentials } from "@/lib/auth";
import { errorResponse, readJsonObject, stringValue } from "@/lib/http";

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return errorResponse("Please send valid JSON.", 400);
  }

  const email = stringValue(body.email).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || email.length > 254 || !password || password.length > 128) {
    return errorResponse("Enter your email and password.", 400);
  }

  const user = await verifyCredentials(email, password);
  if (!user) {
    return errorResponse("Email or password is incorrect.", 401);
  }

  return attachSession(NextResponse.json({ user }), user.id);
}
