import type { Catalog, Product, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  announcements: [
    "Free shipping on orders above ₹499",
    "Pure puja essentials, made with devotion",
    "Cash on delivery available across India",
  ],
  heroEyebrow: "Made with devotion",
  heroTitle: "Every flame begins with",
  heroHighlight: "something pure.",
  heroText:
    "Handpicked ghee, til oil, dhoop and camphor for your daily puja. Made from satvik ingredients, with the devotion your rituals deserve.",
  heroNote: "Shudh • Satvik • Pavitra",
  shippingFee: 49,
  freeShippingAbove: 499,
  contactEmail: "care@deepamrit.in",
  contactPhone: "",
  address: "Deepamrit Products Private Limited, India",
  whatsapp: "",
  instagram: "",
  footerNote:
    "Pure puja essentials, made with devotion in India. Every product is chosen to bring warmth and purity to your daily rituals.",
};

const SEED_DATE = "2026-01-01T00:00:00.000Z";

function seedProducts(): Product[] {
  return [
    {
      id: "ghee-001",
      slug: "pure-pooja-ghee",
      name: "Pure Pooja Ghee",
      tagline: "Satvik ghee for the daily deep",
      description:
        "A rich, golden ghee made for the sacred act of lighting a diya. Deepamrit Pure Pooja Ghee burns clean and steady and brings a warm, familiar fragrance to your morning and evening aarti. Crafted for daily puja and festive rituals.",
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
        "Satvik and shudh — made for puja rituals",
        "Burns clean with a steady flame",
        "Rich aroma for morning and evening aarti",
        "Sealed jar to preserve freshness",
      ],
      ingredients: "Pure cow ghee.",
      usage:
        "Use a clean spoon and a cotton wick. Keep the jar tightly closed in a cool, dry place, away from sunlight.",
      createdAt: SEED_DATE,
    },
    {
      id: "til-oil-001",
      slug: "pooja-til-oil",
      name: "Pooja Til Oil",
      tagline: "Light a diya, invite the divine",
      description:
        "Deepamrit Pooja Til Oil is a light sesame oil made for diyas and daily rituals. It lights easily, burns with a gentle flame and carries the traditional purity your puja room deserves. Non-edible and intended for puja use only.",
      price: 249,
      mrp: 299,
      weight: "500 ml",
      category: "Puja Oil",
      image: "/images/products/pooja-til-oil.webp",
      badge: "Daily Ritual",
      featured: true,
      inStock: true,
      stock: 64,
      features: [
        "Non-edible — for puja use only",
        "Light sesame oil that lights easily",
        "For diya, lamp and ritual offerings",
        "Clean-burning with a gentle aroma",
      ],
      ingredients: "Pure til (sesame) oil.",
      usage:
        "For diya and puja rituals only. Not for consumption. Store in a cool, dry place, away from sunlight.",
      createdAt: SEED_DATE,
    },
    {
      id: "dhoop-001",
      slug: "lavender-dhoop-stick",
      name: "Lavender Dhoop Stick",
      tagline: "A calmer, more divine atmosphere",
      description:
        "Deepamrit Lavender Dhoop Sticks fill your home with a soft, calming fragrance. Use them for your morning puja, evening havan, meditation or simply to make the room feel lighter. Presented in a resealable jar to keep every stick fresh.",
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
        "Soothing lavender fragrance",
        "For puja, havan, meditation and aroma",
        "Long-burning dhoop sticks",
        "Resealable jar keeps sticks fresh",
      ],
      ingredients: "Natural herbs, fragrance and binding agents.",
      usage:
        "Light the tip, let it glow and place it on a dhoop holder. Burn in a ventilated space, away from children and pets.",
      createdAt: SEED_DATE,
    },
    {
      id: "camphor-001",
      slug: "bhimseni-camphor",
      name: "Bhimseni Camphor",
      tagline: "Pure crystals for the aarti thali",
      description:
        "Bhimseni Camphor is the classic finish to a daily aarti. These pure, clear crystals dissolve completely and release a clean, uplifting aroma. Keep a pouch in your puja shelf for aarti, havan and festive rituals.",
      price: 299,
      mrp: 349,
      weight: "250 g",
      category: "Camphor",
      image: "/images/products/bhimseni-camphor.webp",
      badge: "Puja Favourite",
      featured: true,
      inStock: true,
      stock: 36,
      features: [
        "Pure Bhimseni camphor crystals",
        "Dissolves completely with a clean aroma",
        "For aarti, havan and daily puja",
        "Resealable pouch keeps crystals fresh",
      ],
      ingredients: "Pure Bhimseni camphor.",
      usage:
        "Light a small piece in an aarti plate or camphor holder. Keep away from children, pets and flammable objects.",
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
