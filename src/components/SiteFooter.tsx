import Image from "next/image";
import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from "lucide-react";
import type { Settings } from "@/lib/types";
import { whatsappLink } from "@/lib/format";

export default function SiteFooter({ settings }: { settings: Settings }) {
  const year = new Date().getFullYear();
  const collections = [
    { label: "Puja Ghee", category: "Puja Ghee" },
    { label: "Puja Oil", category: "Puja Oil" },
    { label: "Camphor", category: "Camphor" },
    { label: "Agarbatti", category: "Agarbatti" },
    { label: "Ghee Wicks", category: "Wicks" },
  ];

  return (
    <footer
      className="relative overflow-hidden text-cream/75"
      style={{
        backgroundImage:
          "radial-gradient(70% 90% at 12% 0%, rgba(217,106,31,0.2), transparent 58%), radial-gradient(55% 80% at 92% 100%, rgba(196,154,82,0.16), transparent 62%), linear-gradient(160deg, #4a1116 0%, #57151b 48%, #3d0d12 100%)",
      }}
    >
      <div className="pointer-events-none absolute -top-24 -left-20 h-[22rem] w-[22rem] opacity-25">
        <div className="mandala mandala-soft absolute inset-0" />
      </div>
      <div className="pointer-events-none absolute -right-24 -bottom-28 h-[24rem] w-[24rem] opacity-25">
        <div className="mandala mandala-soft absolute inset-0" />
      </div>

      <div className="container-x relative pt-12 pb-8 md:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Deepamrit home"
              className="logo-shine inline-flex items-center rounded-2xl bg-ivory px-3.5 py-2 shadow-card transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Image src="/images/logo.png" alt="Deepamrit" width={307} height={132} className="h-9 w-auto sm:h-10" />
            </Link>
            <p className="mt-3 font-display text-[1.05rem] tracking-[0.04em] text-cream/85">— Pooja Essentials —</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">{settings.footerNote}</p>

            <div className="mt-5 flex items-center gap-2.5">
              {settings.whatsapp && (
                <a
                  href={whatsappLink(settings.whatsapp, "Namaste Deepamrit! I have a question about your puja products.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-espresso"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </a>
              )}
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-espresso"
                >
                  <Camera className="h-4 w-4" aria-hidden />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-[1.15rem] font-semibold text-cream">Explore</h3>
            <span className="mt-2 block h-px w-10 bg-gold/60" aria-hidden />
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop All" },
                { href: "/about", label: "Our Story" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline text-cream/70 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[1.15rem] font-semibold text-cream">The Collection</h3>
            <span className="mt-2 block h-px w-10 bg-gold/60" aria-hidden />
            <ul className="mt-4 space-y-2.5 text-sm">
              {collections.map((item) => (
                <li key={item.category}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(item.category)}`}
                    className="link-underline text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-[1.15rem] font-semibold text-cream">Customer Care</h3>
            <span className="mt-2 block h-px w-10 bg-gold/60" aria-hidden />
            <ul className="mt-4 space-y-3 text-sm">
              {settings.contactPhone && (
                <li>
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                    className="flex items-start gap-2.5 text-cream/70 transition-colors hover:text-cream"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <span>{settings.contactPhone}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-start gap-2.5 text-cream/70 transition-colors hover:text-cream"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span>{settings.contactEmail}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-cream/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>{settings.address}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-flex text-[11.5px] font-semibold tracking-[0.1em] text-gold uppercase transition-colors hover:text-cream"
            >
              Send us a message
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-cream/10 py-4 text-[11px] font-semibold tracking-[0.1em] text-cream/75 uppercase">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold" aria-hidden />
            Secure Payments
          </span>
          <span className="hidden h-4 w-px bg-cream/15 sm:block" aria-hidden />
          <span className="font-display text-[15px] leading-none font-bold tracking-normal text-butter normal-case">UPI</span>
          <span className="hidden h-4 w-px bg-cream/15 sm:block" aria-hidden />
          <span className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-gold" aria-hidden />
            Cash on Delivery
          </span>
        </div>

        <div className="mt-6 text-center">
          <p className="font-display text-[1.05rem] leading-snug text-gold/90 sm:text-[1.2rem]">
            Pure puja essentials, delivered with care.
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.06em] text-cream/45 uppercase">
            Cash on Delivery • UPI available across India
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-cream/10 pt-5 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Deepamrit Products Private Limited. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Made with devotion in India</span>
            <Link href="/admin" className="text-cream/45 transition-colors hover:text-gold">
              Admin Studio
            </Link>
          </div>
        </div>
        <p className="mt-4 text-center text-[10.5px] leading-relaxed text-cream/35">
          CIN: U10500MH2026PTC474063 · GSTIN: 27AAMCD9370P1ZP · DPIIT Recognised Startup · MSME Registered · GST
          Registered Business · Registered Office: R C Barrack No. 37/434, Chembur Colony, Mumbai, Maharashtra –
          400074
        </p>
      </div>
    </footer>
  );
}
