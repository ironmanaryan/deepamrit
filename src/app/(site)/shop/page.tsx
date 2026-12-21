import ShopView from "@/components/ShopView";
import { getCatalog } from "@/lib/store";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Shop Puja Essentials",
  "Shop Deepamrit Pure Pooja Ghee, Pooja Til Oil, Cow Ghee Wicks, Bhimseni Camphor and Premium Agarbatti. Pure puja essentials, made with devotion.",
);

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
}) {
  const [catalog, params] = await Promise.all([getCatalog(), searchParams]);
  const category = typeof params.category === "string" ? params.category : undefined;
  const query = typeof params.q === "string" ? params.q : undefined;
  return <ShopView products={catalog.products} initialCategory={category} initialSearch={query} />;
}
