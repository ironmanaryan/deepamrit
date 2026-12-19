import type { Catalog, Product, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  announcements: [
    "₹499 se upar free delivery",
    "Shudh ghee, til oil, dhoop aur kapoor",
    "Cash on Delivery — poore India me",
  ],
  heroEyebrow: "Puja ke liye, dil se",
  heroTitle: "Chhota sa diya,",
  heroHighlight: "badi si shraddha.",
  heroText:
    "Ghar ki roz ki puja ke liye shudh desi ghee, til ka tel, lavender dhoop aur Bhimseni kapoor — seedha aapke ghar tak. Cash on delivery bhi.",
  heroNote: "Shudh • Satvik • Pavitra",
  shippingFee: 49,
  freeShippingAbove: 499,
  contactEmail: "care@deepamrit.in",
  contactPhone: "+91 91371 66399",
  address: "Deepamrit Products Private Limited, India",
  whatsapp: "919137166399",
  instagram: "",
  footerNote:
    "Deepamrit ek chhota Indian brand hai. Hum ghar ki puja ke liye shudh ghee, til oil, dhoop aur kapoor banate hain — thoda sa, par poore bharose ke saath.",
};

const SEED_DATE = "2026-01-01T00:00:00.000Z";

function seedProducts(): Product[] {
  return [
    {
      id: "ghee-001",
      slug: "pure-pooja-ghee",
      name: "Pure Pooja Ghee",
      tagline: "Shudh ghee, jo diya me saaf jale",
      description:
        "Desi ghee, jo diya jalane ke liye banaya gaya hai. Iski khushbu halki aur asli hai, aur lau seedhi aur sthir rehti hai — subah ke diye se lekar shaam ki aarti tak. 500 ml ka jar, achhe se sealed.",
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
        "Puja ke liye shudh desi ghee",
        "Saaf jalta hai, dhua kam",
        "Diya, aarti aur havan ke liye",
        "Har jar tightly sealed",
      ],
      ingredients: "Shudh desi cow ghee.",
      usage:
        "Saaf spoon aur cotton wick use karein. Jar ko dhoop se door, thandi aur sookhi jagah par band rakhein.",
      createdAt: SEED_DATE,
    },
    {
      id: "til-oil-001",
      slug: "pooja-til-oil",
      name: "Pooja Til Oil",
      tagline: "Diya ke liye halka, saaf jalta til tel",
      description:
        "Til ka shudh tel, jo diya jalane ke liye halka aur saaf hai. Ek baar jalne par lau der tak theek rehti hai, aur kamre me koi kadwahat nahi chhodti. Sirf puja ke liye — khane ke liye nahi.",
      price: 249,
      mrp: 299,
      weight: "500 ml",
      category: "Puja Oil",
      image: "/images/products/pooja-til-oil.webp",
      badge: "Roz ka saath",
      featured: true,
      inStock: true,
      stock: 64,
      features: [
        "Shudh til (sesame) ka tel",
        "Diya aur puja ke liye — khane ke liye nahi",
        "Saaf jalta hai, kam dhua",
        "Lambi lau ke liye achha",
      ],
      ingredients: "Shudh til (sesame) oil.",
      usage:
        "Sirf diya aur puja ke liye. Khane ke liye nahi. Dhoop se door, thandi jagah par rakhein.",
      createdAt: SEED_DATE,
    },
    {
      id: "dhoop-001",
      slug: "lavender-dhoop-stick",
      name: "Lavender Dhoop Stick",
      tagline: "Halki lavender khushbu, shaant mann",
      description:
        "Lavender ki halki khushbu wali dhoop sticks — subah ki puja, shaam ki aarti ya padhai ke waqt ke liye. Khushbu tez nahi hai, bas itni ki kamra shaant ho jaye. 24 sticks ka jar, jo dubara band ho jata hai.",
      price: 199,
      mrp: 249,
      weight: "Jar of 24 sticks",
      category: "Dhoop & Fragrance",
      image: "/images/products/lavender-dhoop-stick.webp",
      badge: "Naya",
      featured: true,
      inStock: true,
      stock: 55,
      features: [
        "Lavender ki halki, soothing khushbu",
        "Puja, havan aur dhyan ke liye",
        "Kam dhua, lambi jalne wali dhoop",
        "Jar dubara band ho sakta hai",
      ],
      ingredients: "Natural herbs, lavender fragrance aur binding agents.",
      usage:
        "Tip jalayein, halka sa jalta chhodein aur dhoop holder me rakhein. Khidki khol kar ventilated kamre me jalayein.",
      createdAt: SEED_DATE,
    },
    {
      id: "camphor-001",
      slug: "bhimseni-camphor",
      name: "Bhimseni Camphor",
      tagline: "Aarti ke liye shudh, poora jalne wala kapoor",
      description:
        "Bhimseni kapoor ke saaf crystals. Thoda sa jale to poora khatam — thali me koi rakh nahi bachti, aur khushbu saaf aur halki hoti hai. Aarti, havan aur roz ki puja ke liye. 250 g ka zip pouch.",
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
        "Shudh Bhimseni kapoor crystals",
        "Poora jal jata hai, koi rakh nahi",
        "Aarti, havan aur daily puja ke liye",
        "Zip pouch me tight packing",
      ],
      ingredients: "Shudh Bhimseni camphor.",
      usage:
        "Aarti thali ya kapoor holder me thoda sa jala kar dhup dein. Bachchon, pets aur parde se door rakhein.",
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
