import ContactView from "@/components/ContactView";
import { getCatalog } from "@/lib/store";
import { pageMetadata } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "Contact Us",
  "Questions about a Deepamrit product, an order, or a festive requirement? Send us a message and our team will get back to you within one working day.",
);

export default async function ContactPage() {
  const { settings } = await getCatalog();
  return <ContactView settings={settings} />;
}
