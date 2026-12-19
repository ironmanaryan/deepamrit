import OrderSuccess from "@/components/OrderSuccess";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Order Confirmed", "Thank you for shopping with Deepamrit.");

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderSuccess orderId={decodeURIComponent(id)} />;
}
