import { getCloudflareContext } from "@opennextjs/cloudflare";

type D1Result<T = unknown> = { results?: T[]; success: boolean };

/** Minimal shape of the Cloudflare D1 database used for orders and messages. */
export type D1Prepared = {
  bind(...values: unknown[]): D1Prepared;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
};

export type D1Like = {
  prepare(sql: string): D1Prepared;
};

/**
 * Returns the Cloudflare D1 database when the app runs on Cloudflare Workers.
 * Returns null on Vercel and during local development, where the KV namespace
 * or local .data files are used instead.
 */
export async function getDb(): Promise<D1Like | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    const env = context.env as unknown as Record<string, unknown>;
    const db = env.DEEPAMRIT_DB;
    if (!db || typeof db !== "object") return null;
    return db as D1Like;
  } catch {
    return null;
  }
}
