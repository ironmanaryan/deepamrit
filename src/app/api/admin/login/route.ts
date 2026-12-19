import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createSessionToken,
  SESSION_MAX_AGE,
  verifyAdminPassword,
} from "@/lib/auth";
import { jsonError } from "@/lib/api";

export const runtime = "nodejs";

type Attempt = { count: number; resetAt: number };
const attempts = new Map<string, Attempt>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function getClientKey(request: Request): string {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

export async function POST(request: Request) {
  const key = getClientKey(request);
  const now = Date.now();
  const record = attempts.get(key);
  if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
    return jsonError("Too many attempts. Please wait 10 minutes and try again.", 429);
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return jsonError("Please enter your password.");
  }

  if (!password) return jsonError("Please enter your password.");

  if (!verifyAdminPassword(password)) {
    const current = record && record.resetAt > now ? record : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    attempts.set(key, current);
    await new Promise((resolve) => setTimeout(resolve, 350));
    return jsonError("That password is not correct. Please try again.", 401);
  }

  attempts.delete(key);
  const token = createSessionToken();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
