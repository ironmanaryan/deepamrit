import { NextResponse } from "next/server";
import { guardAdmin, handleRouteError, jsonError } from "@/lib/api";
import { saveMedia } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const denied = await guardAdmin();
  if (denied) return denied;
  try {
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return jsonError("Please choose an image to upload.");
    }
    const file = form.get("file");
    if (!(file instanceof File)) return jsonError("Please choose an image to upload.");
    const url = await saveMedia(file);
    return NextResponse.json({ url }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
