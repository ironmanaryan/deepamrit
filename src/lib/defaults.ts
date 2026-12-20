import type { Catalog, Product, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  announcements: ["Free delivery above ₹499 · Cash on Delivery & UPI across India"],
  heroEyebrow: "Puja essentials, delivered",
  heroTitle: "Pure puja essentials,",
  heroHighlight: "made for every home.",
  heroText:
    "Pure sesame Pooja Til Oil for your diya and Bhimseni Camphor for aarti — the two essentials for your daily puja. Made with care, packed tight and delivered to your door. Pay by Cash on Delivery or UPI.",
  heroNote: "Pure • Authentic • Fast delivery",
  shippingFee: 49,
  freeShippingAbove: 499,
  contactEmail: "tarunsbansal1992@gmail.com",
  contactPhone: "+91 81695 14286",
  address: "1904 Maxima A Casa Bella Gold, Dombivali East, Mumbai, Maharashtra - 421204",
  whatsapp: "918169514286",
  instagram: "",
  footerNote:
    "Deepamrit is a small Indian brand for daily puja essentials. We keep our range short — pure Pooja Til Oil and Bhimseni Camphor — and make each one with care.",
};

const SEED_DATE = "2026-01-01T00:00:00.000Z";

function seedProducts(): Product[] {
  return [
    {
      id: "til-oil-1l",
      slug: "pooja-til-oil-1l",
      name: "Pooja Til Oil 1 L",
      tagline: "Pure sesame oil for a steady, smoke-free diya",
      description:
        "Pure sesame (til) oil made for daily puja — light, clean-burning and smoke-free for diyas, havan and religious rituals. One bottle keeps your diya glowing steadily from the morning puja to the evening aarti. For puja use only. Comes in a sealed 1 litre bottle.",
      price: 257,
      mrp: 999,
      weight: "1 Litre",
      category: "Puja Oil",
      image: "/images/products/pooja-til-oil-1l.webp",
      badge: "Everyday favourite",
      featured: true,
      inStock: true,
      stock: 60,
      features: [
        "Pure sesame (til) oil",
        "Smoke-free, steady flame for diyas",
        "For diya, havan and daily puja",
        "Not for cooking",
        "Sealed 1 litre bottle",
      ],
      ingredients: "Pure sesame (til) oil.",
      usage:
        "Pour into a clean diya with a cotton wick. For puja use only — not for cooking. Store in a cool, dry place away from sunlight.",
      createdAt: SEED_DATE,
    },
    {
      id: "til-oil-3l",
      slug: "pooja-til-oil-pack-of-3",
      name: "Pooja Til Oil Pack of 3",
      tagline: "Festival pack — three 1 litre bottles of pure til oil",
      description:
        "A festival pack of three 1 litre bottles of pure sesame (til) oil. Light, clean-burning and smoke-free for diyas, havan and religious rituals. A full 3 litres that lasts through festive weeks and daily puja. For puja use only.",
      price: 658,
      mrp: 1497,
      weight: "3 × 1 Litre",
      category: "Puja Oil",
      image: "/images/products/pooja-til-oil-3l-pack.webp",
      badge: "Best value",
      featured: true,
      inStock: true,
      stock: 36,
      features: [
        "Pack of three 1 litre bottles (3 L total)",
        "Pure sesame oil — smoke-free for havan and diyas",
        "Best value for festivals and daily puja",
        "Not for cooking",
        "Sealed bottles, packed tight",
      ],
      ingredients: "Pure sesame (til) oil.",
      usage:
        "Pour into a clean diya with a cotton wick. For puja use only — not for cooking. Store in a cool, dry place away from sunlight.",
      createdAt: SEED_DATE,
    },
    {
      id: "camphor-jar",
      slug: "bhimseni-camphor-jar",
      name: "Bhimseni Camphor Jar",
      tagline: "Pure camphor crystals that burn away completely",
      description:
        "Clean, pure crystals of Bhimseni camphor in a sturdy 100 g jar. A small piece burns down fully and spreads a fresh, divine aroma for aarti, havan and daily puja. Nothing is left behind in the plate. Traditional purity, divine aroma.",
      price: 236,
      mrp: 650,
      weight: "100 g",
      category: "Camphor",
      image: "/images/products/bhimseni-camphor-jar.webp",
      badge: "Customer favourite",
      featured: true,
      inStock: true,
      stock: 48,
      features: [
        "100% pure Bhimseni camphor crystals",
        "Burns completely, leaves no residue",
        "Fresh aroma for aarti, havan and daily puja",
        "Sturdy 100 g jar with screw lid",
        "Traditional purity, divine aroma",
      ],
      ingredients: "Pure Bhimseni camphor.",
      usage:
        "Light a small piece in an aarti plate or camphor holder. Keep away from children, pets and curtains.",
      createdAt: SEED_DATE,
    },
    {
      id: "camphor-pouch",
      slug: "bhimseni-camphor-pouch",
      name: "Bhimseni Camphor Pouch",
      tagline: "Value pouch of pure camphor for everyday aarti",
      description:
        "The same pure Bhimseni camphor crystals in a tight, resealable 100 g pouch. Easy to carry to the temple or keep on your puja shelf. Burns fully with a fresh, divine aroma and leaves nothing behind. Traditional purity, divine aroma.",
      price: 224,
      mrp: 650,
      weight: "100 g",
      category: "Camphor",
      image: "/images/products/bhimseni-camphor-pouch.webp",
      badge: "Value pack",
      featured: true,
      inStock: true,
      stock: 60,
      features: [
        "100% pure Bhimseni camphor crystals",
        "Burns completely, leaves no residue",
        "Resealable 100 g pouch stays fresh",
        "For aarti, havan and daily puja",
        "Easy to store and carry",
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
