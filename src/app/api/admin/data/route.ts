import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError } from "@/lib/api";
import { getCatalogStrict, getMessages, getOrders } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const [catalog, orders, messages] = await Promise.all([
      getCatalogStrict(),
      getOrders(),
      getMessages(),
    ]);
    return NextResponse.json({ catalog, orders, messages });
  } catch (error) {
    return handleRouteError(error);
  }
}
