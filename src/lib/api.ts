import { NextResponse } from "next/server";
import { isAdminRequest } from "./auth";
import { ValidationError } from "./validation";

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function handleRouteError(error: unknown) {
  if (error instanceof ValidationError) {
    return jsonError(error.message, 400);
  }
  console.error("[api] Unhandled error:", error);
  return jsonError("Something went wrong on our side. Please try again.", 500);
}

export async function readBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ValidationError("Invalid request body.");
  }
}

/** Returns a 401 response when the caller is not a signed-in admin. */
export async function guardAdmin(): Promise<NextResponse | null> {
  if (await isAdminRequest()) return null;
  return jsonError("Your session has expired. Please sign in again.", 401);
}
