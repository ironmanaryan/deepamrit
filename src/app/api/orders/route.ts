import { NextResponse } from "next/server";
import { handleRouteError, readBody } from "@/lib/api";
import { createOrder } from "@/lib/store";
import { parseOrderInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await readBody(request);
    const input = parseOrderInput(body);
    const order = await createOrder(input);
    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
