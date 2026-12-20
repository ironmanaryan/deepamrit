import type { Metadata, Viewport } from "next";
import { Hammersmith_One } from "next/font/google";
import "./globals.css";

const hammersmith = Hammersmith_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hammersmith",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://deepamrit.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Deepamrit — Pure Puja Essentials, Made with Devotion",
    template: "%s | Deepamrit",
  },
  description:
    "Buy Pure Pooja Ghee, Pooja Til Oil, Cow Ghee Wicks, Bhimseni Camphor and Premium Agarbatti online. Pure puja essentials delivered across India with Cash on Delivery and UPI.",
  keywords: [
    "Deepamrit",
    "pooja ghee",
    "non edible pooja ghee",
    "pooja til oil",
    "puja oil",
    "bhimseni camphor",
    "rose agarbatti",
    "mogra agarbatti",
    "lavender agarbatti",
    "sandalwood agarbatti",
    "loban agarbatti",
    "oudh agarbatti",
    "cow ghee wicks",
    "diya batti",
    "puja essentials online",
    "puja products online",
  ],
  applicationName: "Deepamrit",
  authors: [{ name: "Deepamrit" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Deepamrit",
    title: "Deepamrit — Pure Puja Essentials, Made with Devotion",
    description:
      "Pure Pooja Ghee, Til Oil, Cow Ghee Wicks, Bhimseni Camphor and Premium Agarbatti for your daily puja. Pure, authentic essentials delivered across India.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepamrit — Pure Puja Essentials, Made with Devotion",
    description:
      "Pure Pooja Ghee, Til Oil, Cow Ghee Wicks, Bhimseni Camphor and Premium Agarbatti for your daily puja. Made in India.",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#2b170e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={hammersmith.variable}>
      <body className="min-h-screen bg-cream font-sans text-espresso antialiased">{children}</body>
    </html>
  );
}
