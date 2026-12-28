import { NextRequest, NextResponse } from "next/server";
import { listCourses } from "@/lib/db";

export function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const courses = listCourses({
    query: search.get("q")?.slice(0, 100) ?? undefined,
    field: search.get("field")?.slice(0, 80) ?? undefined,
    language: search.get("language")?.slice(0, 40) ?? undefined,
  });

  return NextResponse.json({ courses });
}
