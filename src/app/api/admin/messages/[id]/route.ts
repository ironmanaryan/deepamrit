import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError, readBody } from "@/lib/api";
import { deleteMessage, updateMessage } from "@/lib/store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const { id } = await params;
    const body = (await readBody(request)) as { read?: unknown };
    const message = await updateMessage(id, { read: Boolean(body?.read) });
    return NextResponse.json({ message });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const { id } = await params;
    await deleteMessage(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
