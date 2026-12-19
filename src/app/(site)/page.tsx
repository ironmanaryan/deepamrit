import HomeView from "@/components/HomeView";
import { getCatalog } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const catalog = await getCatalog();
  return <HomeView products={catalog.products} settings={catalog.settings} />;
}
