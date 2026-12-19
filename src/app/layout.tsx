import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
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
    "Pure Pooja Ghee, Pooja Til Oil, Lavender Dhoop Sticks and Bhimseni Camphor for your daily puja. Shudh, satvik and pavitra essentials, made with devotion in India.",
  keywords: [
    "Deepamrit",
    "pooja ghee",
    "pooja til oil",
    "lavender dhoop stick",
    "bhimseni camphor",
    "puja essentials online",
    "satvik puja products",
  ],
  applicationName: "Deepamrit",
  authors: [{ name: "Deepamrit" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Deepamrit",
    title: "Deepamrit — Pure Puja Essentials, Made with Devotion",
    description:
      "Handpicked ghee, til oil, dhoop and camphor for your daily puja. Shudh, satvik and pavitra — made with devotion in India.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepamrit — Pure Puja Essentials, Made with Devotion",
    description:
      "Handpicked ghee, til oil, dhoop and camphor for your daily puja. Made with devotion in India.",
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
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-espresso antialiased">{children}</body>
    </html>
  );
}
