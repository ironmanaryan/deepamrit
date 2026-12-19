import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError, readBody } from "@/lib/api";
import { updateOrderStatus } from "@/lib/store";
import { parseOrderStatus } from "@/lib/validation";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const { id } = await params;
    const body = (await readBody(request)) as { status?: unknown };
    const status = parseOrderStatus(body?.status);
    const order = await updateOrderStatus(id, status);
    return NextResponse.json({ order });
  } catch (error) {
    return handleRouteError(error);
  }
}
