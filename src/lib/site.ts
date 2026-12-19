import type { Metadata } from "next";

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://deepamrit.vercel.app";
}

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Deepamrit`,
      description,
      type: "website",
    },
  };
}
