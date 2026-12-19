import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError, readBody } from "@/lib/api";
import { getCatalogStrict, updateSettings } from "@/lib/store";
import { parseSettingsPatch } from "@/lib/validation";

export const runtime = "nodejs";

export async function PUT(request: Request) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    const body = await readBody(request);
    const catalog = await getCatalogStrict();
    const next = parseSettingsPatch(body, catalog.settings);
    const settings = await updateSettings(next);
    return NextResponse.json({ settings });
  } catch (error) {
    return handleRouteError(error);
  }
}
