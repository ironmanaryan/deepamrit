import type { ReactNode } from "react";
import { getCatalog } from "@/lib/store";
import { CartProvider } from "@/components/CartProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { settings, products } = await getCatalog();

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader settings={settings} products={products} />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={settings} />
      </div>
      <CartDrawer settings={settings} />
      <WhatsAppButton />
    </CartProvider>
  );
}
