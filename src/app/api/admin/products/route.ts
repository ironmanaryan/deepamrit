import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError, readBody } from "@/lib/api";
import { createProduct, getCatalogStrict } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const catalog = await getCatalogStrict();
    return NextResponse.json({ products: catalog.products });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const body = await readBody(request);
    const product = await createProduct(body);
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
