import CheckoutView from "@/components/CheckoutView";
import { getCatalog } from "@/lib/store";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Checkout",
  "Complete your Deepamrit order with Cash on Delivery or UPI across India.",
);

export default async function CheckoutPage() {
  const { settings } = await getCatalog();
  return <CheckoutView settings={settings} />;
}
