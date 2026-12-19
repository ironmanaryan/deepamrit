import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getCatalog } from "@/lib/store";
import { formatINR } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.products.find((p) => p.slug === slug);
  if (!product) return { title: "Product not found" };
  const description = `${product.tagline} — ${product.name} (${product.weight}) at ${formatINR(product.price)}. Pure puja essentials from Deepamrit.`;
  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} | Deepamrit`,
      description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = catalog.products
    .filter((p) => p.id !== product.id && p.inStock && p.stock > 0)
    .slice(0, 3);

  return <ProductDetail product={product} related={related} settings={catalog.settings} />;
}
