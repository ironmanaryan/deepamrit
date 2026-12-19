import { NextResponse } from "next/server";
import { handleRouteError, readBody } from "@/lib/api";
import { createMessage } from "@/lib/store";
import { parseMessageInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readBody(request);
    const input = parseMessageInput(body);
    await createMessage(input);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
