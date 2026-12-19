import { NextResponse } from "next/server";
import { get } from "@vercel/blob";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ pathname: string[] }> };

/**
 * Serves product images that were uploaded to the private Blob store.
 * Only "media/<uuid>.<ext>" paths are exposed. Uploaded files have
 * unguessable names and are cached aggressively at the edge.
 */
export async function GET(_request: Request, { params }: Ctx) {
  const { pathname } = await params;
  const joined = pathname.join("/");
  if (!/^media\/[a-zA-Z0-9-]+\.(jpg|jpeg|png|webp|avif)$/.test(joined)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  try {
    const result = await get(joined, { access: "private" });
    if (!result || result.statusCode !== 200) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return new NextResponse(result.stream, {
      status: 200,
      headers: {
        "Content-Type": result.blob.contentType || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[media] Could not read blob:", error);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
