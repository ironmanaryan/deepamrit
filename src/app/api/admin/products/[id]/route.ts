import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError, readBody } from "@/lib/api";
import { deleteProduct, updateProduct } from "@/lib/store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Ctx) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const { id } = await params;
    const body = await readBody(request);
    const product = await updateProduct(id, body);
    return NextResponse.json({ product });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
