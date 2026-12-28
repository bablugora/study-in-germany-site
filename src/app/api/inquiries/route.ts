import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getDatabase } from "@/lib/db";
import { errorResponse, readJsonObject, stringValue } from "@/lib/http";
import { visaServices } from "@/lib/visa-services";

const serviceNames = new Set<string>(
  visaServices.map((service) => service.title),
);

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return errorResponse("Please send valid JSON.", 400);
  }

  const name = stringValue(body.name);
  const email = stringValue(body.email).toLowerCase();
  const phone = stringValue(body.phone);
  const service = stringValue(body.service);
  const message = stringValue(body.message);
  const consent = body.consent === true;
  if (name.length < 2 || name.length > 80) {
    return errorResponse("Name must be between 2 and 80 characters.", 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return errorResponse("Enter a valid email address.", 400);
  }
  if (!/^[+0-9()\s-]{7,25}$/.test(phone)) {
    return errorResponse("Enter a valid phone number with country code.", 400);
  }
  if (!serviceNames.has(service)) {
    return errorResponse("Choose a service.", 400);
  }
  if (!consent) {
    return errorResponse("Please agree to be contacted about your enquiry.", 400);
  }
  if (message.length > 2000) {
    return errorResponse("Message must be under 2,000 characters.", 400);
  }

  getDatabase()
    .prepare(
      `INSERT INTO inquiries
       (id, name, email, phone, service, message, consent_at, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?)`,
    )
    .run(randomUUID(), name, email, phone, service, message, Date.now(), Date.now());

  return NextResponse.json(
    { success: true, message: "Thanks — your enquiry has been received." },
    { status: 201 },
  );
}
