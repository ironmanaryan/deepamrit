import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Minimal shape of the Cloudflare KV namespace used for catalogue data. */
export type DataKv = {
  get(key: string, type: "text"): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
};

/**
 * Returns the Cloudflare KV namespace when the app runs on Cloudflare Workers.
 * Returns null on Vercel and during local development, where the Vercel Blob
 * or local .data files are used instead.
 */
export async function getDataKv(): Promise<DataKv | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    const env = context.env as unknown as Record<string, unknown>;
    const bucket = env.DEEPAMRIT_KV;
    if (!bucket || typeof bucket !== "object") return null;
    return bucket as DataKv;
  } catch {
    return null;
  }
}
