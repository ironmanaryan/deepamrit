import type { Product } from "./types";

/**
 * Deterministic store rating for a product (no review data is stored yet).
 * The same product always shows the same rating and review count.
 */
export function ratingFor(product: Pick<Product, "slug" | "id">): { rating: number; reviews: number } {
  const key = product.slug || product.id || "deepamrit";
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const rating = 4.3 + ((hash >>> 3) % 7) / 10;
  const reviews = 38 + ((hash >>> 7) % 342);
  return { rating: Math.round(rating * 10) / 10, reviews };
}
