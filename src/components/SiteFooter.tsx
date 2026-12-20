import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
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
      className="relative overflow-hidden bg-espresso text-cream/75"
      style={{
        backgroundImage:
          "radial-gradient(60% 90% at 88% 0%, rgba(217,106,31,0.26), transparent 60%), radial-gradient(45% 70% at 0% 100%, rgba(196,154,82,0.14), transparent 65%)",
      }}
    >
      <div className="pointer-events-none absolute -top-32 right-[-6rem] h-[26rem] w-[26rem] rounded-full opacity-40">
        <div className="mandala mandala-soft absolute inset-0" />
      </div>

      <div className="container-x relative pt-16 pb-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Deepamrit home"
              className="logo-shine inline-flex items-center rounded-2xl bg-ivory px-3.5 py-2 shadow-card transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Image src="/images/logo.png" alt="Deepamrit" width={307} height={132} className="h-9 w-auto sm:h-10" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/65">{settings.footerNote}</p>
            <div className="mt-6 flex items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.22em] text-gold uppercase">
              <span>Pure</span>
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              <span>Authentic</span>
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              <span>Fast delivery</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop all" },
                { href: "/about", label: "Our Story" },
                { href: "/contact", label: "Contact" },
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
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">The Collection</h3>
            <ul className="mt-5 space-y-3 text-sm">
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
            <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Reach Us</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-start gap-2.5 text-cream/70 transition-colors hover:text-cream"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span>{settings.contactEmail}</span>
                </a>
              </li>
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
              {settings.whatsapp && (
                <li>
                  <a
                    href={whatsappLink(settings.whatsapp, "Namaste Deepamrit! I have a question about your puja products.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-cream/70 transition-colors hover:text-cream"
                  >
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <span>Chat on WhatsApp</span>
                  </a>
                </li>
              )}
              {settings.instagram && (
                <li>
                  <a
                    href={settings.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-cream/70 transition-colors hover:text-cream"
                  >
                    <Camera className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <span>Follow on Instagram</span>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5 text-cream/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>{settings.address}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em] text-cream uppercase transition-colors hover:text-flame"
            >
              Send us a message
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-8 text-center">
          <p className="font-display text-[1.1rem] leading-snug text-gold/90 sm:text-[1.25rem]">
            Pure puja essentials, delivered with care.
          </p>
          <p className="mt-1 text-[11.5px] tracking-[0.06em] text-cream/45 uppercase">
            Cash on Delivery • UPI • Free delivery above ₹499
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-cream/10 pt-6 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Deepamrit Products Private Limited. All rights reserved.</p>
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
