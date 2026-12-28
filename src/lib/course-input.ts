import { stringValue } from "@/lib/http";

const allowedFields = new Set([
  "Engineering & technology",
  "Business & management",
  "Data & natural sciences",
  "Arts & humanities",
  "Social sciences",
  "Other",
]);

export type CourseInput = {
  title: string;
  university: string;
  city: string;
  field: string;
  degreeLevel: string;
  language: string;
  durationMonths: number;
  tuitionNote: string;
  sourceUrl: string;
};

export function parseCourseInput(body: Record<string, unknown>): CourseInput | null {
  const title = stringValue(body.title);
  const university = stringValue(body.university);
  const city = stringValue(body.city);
  const field = stringValue(body.field);
  const degreeLevel = stringValue(body.degreeLevel);
  const language = stringValue(body.language);
  const tuitionNote = stringValue(body.tuitionNote);
  const sourceUrl = stringValue(body.sourceUrl);
  const durationMonths = Number(body.durationMonths);

  if (
    title.length < 3 ||
    title.length > 150 ||
    university.length < 2 ||
    university.length > 150 ||
    city.length < 2 ||
    city.length > 100 ||
    !allowedFields.has(field) ||
    degreeLevel.length < 2 ||
    degreeLevel.length > 60 ||
    language.length < 2 ||
    language.length > 60 ||
    !Number.isInteger(durationMonths) ||
    durationMonths < 1 ||
    durationMonths > 60 ||
    tuitionNote.length < 3 ||
    tuitionNote.length > 240 ||
    sourceUrl.length > 500
  ) {
    return null;
  }

  try {
    const url = new URL(sourceUrl);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }
  } catch {
    return null;
  }

  return {
    title,
    university,
    city,
    field,
    degreeLevel,
    language,
    durationMonths,
    tuitionNote,
    sourceUrl,
  };
}
