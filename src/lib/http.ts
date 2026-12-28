import { NextResponse } from "next/server";

export async function readJsonObject(request: Request) {
  try {
    const body: unknown = await request.json();
    return body !== null && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
