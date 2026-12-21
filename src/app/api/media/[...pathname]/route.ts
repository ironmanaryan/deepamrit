import { NextResponse } from "next/server";
import { get } from "@vercel/blob";
import { getDataKv } from "@/lib/kv";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ pathname: string[] }> };

const MEDIA_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

/**
 * Serves product images that were uploaded to private storage.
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
    const kv = await getDataKv();
    if (kv) {
      const base64 = await kv.get(joined, "text");
      if (!base64) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      const ext = joined.split(".").pop()?.toLowerCase() ?? "";
      const bytes = Buffer.from(base64, "base64");
      return new NextResponse(new Uint8Array(bytes), {
        status: 200,
        headers: {
          "Content-Type": MEDIA_TYPES[ext] || "application/octet-stream",
          "Cache-Control": "public, max-age=31536000, immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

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
    console.error("[media] Could not read media:", error);
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
