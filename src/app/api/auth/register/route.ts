import { NextResponse } from "next/server";
import { attachSession, createUser } from "@/lib/auth";
import { errorResponse, readJsonObject, stringValue } from "@/lib/http";

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return errorResponse("Please send valid JSON.", 400);
  }

  const name = stringValue(body.name);
  const email = stringValue(body.email).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (name.length < 2 || name.length > 80) {
    return errorResponse("Name must be between 2 and 80 characters.", 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return errorResponse("Enter a valid email address.", 400);
  }
  if (password.length < 10 || password.length > 128) {
    return errorResponse("Password must be between 10 and 128 characters.", 400);
  }

  const user = await createUser(name, email, password);
  if (!user) {
    return errorResponse("An account with that email already exists.", 409);
  }

  return attachSession(NextResponse.json({ user }, { status: 201 }), user.id);
}
