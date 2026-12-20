import type { Catalog, Product, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  announcements: ["Free delivery above ₹499 · Cash on Delivery & UPI across India"],
  heroEyebrow: "Puja essentials, delivered",
  heroTitle: "Pure puja essentials,",
  heroHighlight: "made for every home.",
  heroText:
    "Pure desi ghee, til oil, lavender dhoop and Bhimseni camphor — the four essentials for your daily puja. Made with care, packed tight and delivered to your door. Pay by Cash on Delivery or UPI.",
  heroNote: "Pure • Authentic • Fast delivery",
  shippingFee: 49,
  freeShippingAbove: 499,
  contactEmail: "tarunsbansal1992@gmail.com",
  contactPhone: "+91 81695 14286",
  address: "1904 Maxima A Casa Bella Gold, Dombivali East, Mumbai, Maharashtra - 421204",
  whatsapp: "918169514286",
  instagram: "",
  footerNote:
    "Deepamrit is a small Indian brand for daily puja essentials. We keep our range short — pure ghee, til oil, dhoop and camphor — and make each one with care.",
};

const SEED_DATE = "2026-01-01T00:00:00.000Z";

function seedProducts(): Product[] {
  return [
    {
      id: "ghee-001",
      slug: "pure-pooja-ghee",
      name: "Pure Pooja Ghee",
      tagline: "Pure ghee that burns clean and steady",
      description:
        "A pure desi ghee made for lighting diyas. Its aroma is light and natural, and the flame stays straight and steady — from the morning diya to the evening aarti. Comes in a 500 ml jar, sealed tight.",
      price: 649,
      mrp: 749,
      weight: "500 ml",
      category: "Puja Ghee",
      image: "/images/products/pooja-ghee.webp",
      badge: "Bestseller",
      featured: true,
      inStock: true,
      stock: 42,
      features: [
        "Pure desi ghee for daily puja",
        "Burns clean with less smoke",
        "For diya, aarti and havan",
        "Every jar tightly sealed",
      ],
      ingredients: "Pure desi cow ghee.",
      usage:
        "Use a clean spoon and a cotton wick. Keep the jar closed, away from sunlight, in a cool and dry place.",
      createdAt: SEED_DATE,
    },
    {
      id: "til-oil-001",
      slug: "pooja-til-oil",
      name: "Pooja Til Oil",
      tagline: "Light, clean-burning sesame oil for diyas",
      description:
        "Pure sesame (til) oil, light and clean for lighting diyas. One light keeps a steady flame for a long time and leaves no heavy smell in the room. For puja use only — not for cooking.",
      price: 249,
      mrp: 299,
      weight: "500 ml",
      category: "Puja Oil",
      image: "/images/products/pooja-til-oil.webp",
      badge: "Everyday favourite",
      featured: true,
      inStock: true,
      stock: 64,
      features: [
        "Pure sesame (til) oil",
        "For diya and puja — not for cooking",
        "Burns clean with less smoke",
        "Gives a long, steady flame",
      ],
      ingredients: "Pure sesame (til) oil.",
      usage: "For diya and puja use only. Not for cooking. Store in a cool place away from sunlight.",
      createdAt: SEED_DATE,
    },
    {
      id: "dhoop-001",
      slug: "lavender-dhoop-stick",
      name: "Lavender Dhoop Stick",
      tagline: "Soft lavender fragrance for a calm room",
      description:
        "Dhoop sticks with a gentle lavender fragrance — for morning puja, evening aarti or quiet study time. The scent is never strong, just enough to settle the room. Comes in a resealable jar of 24 sticks.",
      price: 199,
      mrp: 249,
      weight: "Jar of 24 sticks",
      category: "Dhoop & Fragrance",
      image: "/images/products/lavender-dhoop-stick.webp",
      badge: "New",
      featured: true,
      inStock: true,
      stock: 55,
      features: [
        "Soft, soothing lavender fragrance",
        "For puja, havan and meditation",
        "Low smoke, long-lasting burn",
        "Resealable jar keeps sticks fresh",
      ],
      ingredients: "Natural herbs, lavender fragrance and binding agents.",
      usage:
        "Light the tip, let it glow gently and place it in a dhoop holder. Burn in a ventilated room with a window open.",
      createdAt: SEED_DATE,
    },
    {
      id: "camphor-001",
      slug: "bhimseni-camphor",
      name: "Bhimseni Camphor",
      tagline: "Pure camphor that burns away completely",
      description:
        "Clean crystals of Bhimseni camphor. A small piece burns down completely — nothing is left in the plate — and the fragrance is fresh and light. For aarti, havan and daily puja. Comes in a 250 g zip pouch.",
      price: 299,
      mrp: 349,
      weight: "250 g",
      category: "Camphor",
      image: "/images/products/bhimseni-camphor.webp",
      badge: "Customer favourite",
      featured: true,
      inStock: true,
      stock: 36,
      features: [
        "Pure Bhimseni camphor crystals",
        "Burns completely, leaves no residue",
        "For aarti, havan and daily puja",
        "Tight zip-lock pouch",
      ],
      ingredients: "Pure Bhimseni camphor.",
      usage:
        "Light a small piece in an aarti plate or camphor holder. Keep away from children, pets and curtains.",
      createdAt: SEED_DATE,
    },
  ];
}

export function defaultCatalog(): Catalog {
  return {
    version: 1,
    products: seedProducts(),
    settings: {
      ...DEFAULT_SETTINGS,
      announcements: [...DEFAULT_SETTINGS.announcements],
    },
  };
}
