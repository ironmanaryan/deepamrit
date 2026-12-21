import { ORDER_STATUSES, type OrderStatus, type PaymentMethod, type Settings } from "./types";
import { slugify } from "./format";

export class ValidationError extends Error {
  status = 400;
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

function text(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function money(value: unknown, fallback = 0): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n) || n < 0) return fallback;
  return Math.min(Math.round(n * 100) / 100, 10_000_000);
}

export type ProductInput = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  mrp: number;
  weight: string;
  category: string;
  image: string;
  badge: string;
  featured: boolean;
  newArrival: boolean;
  inStock: boolean;
  stock: number;
  features: string[];
  ingredients: string;
  usage: string;
};

export function parseProductInput(raw: unknown): ProductInput {
  if (!raw || typeof raw !== "object") throw new ValidationError("Product details are missing.");
  const r = raw as Record<string, unknown>;
  const name = text(r.name, 100);
  if (name.length < 2) throw new ValidationError("Product name is required.");
  const description = text(r.description, 3000);
  if (description.length < 10) throw new ValidationError("Please add a short description (at least 10 characters).");
  const category = text(r.category, 60);
  if (!category) throw new ValidationError("Category is required.");
  const image = text(r.image, 500);
  if (!image || !(image.startsWith("/") || image.startsWith("https://"))) {
    throw new ValidationError("Please upload a product image or paste a valid image URL.");
  }
  const price = money(r.price, NaN as unknown as number);
  if (!Number.isFinite(price) || price <= 0) throw new ValidationError("Selling price must be greater than zero.");
  let mrp = money(r.mrp, 0);
  if (mrp > 0 && mrp < price) mrp = price;
  if (mrp > 50_000_000) mrp = price;
  const stockRaw = Number(r.stock);
  const stock = Number.isFinite(stockRaw) ? Math.max(0, Math.min(99999, Math.round(stockRaw))) : 0;
  const features = Array.isArray(r.features)
    ? r.features.map((f) => text(f, 180)).filter(Boolean).slice(0, 8)
    : [];
  const providedSlug = slugify(text(r.slug, 80));
  return {
    slug: providedSlug || slugify(name),
    name,
    tagline: text(r.tagline, 160),
    description,
    price,
    mrp,
    weight: text(r.weight, 60) || "1 unit",
    category,
    image,
    badge: text(r.badge, 40),
    featured: Boolean(r.featured),
    newArrival: r.newArrival === undefined ? true : Boolean(r.newArrival),
    inStock: Boolean(r.inStock),
    stock,
    features,
    ingredients: text(r.ingredients, 1200),
    usage: text(r.usage, 1500),
  };
}

export type OrderInput = {
  payment: PaymentMethod;
  items: { id: string; quantity: number }[];
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    notes: string;
  };
};

export function normalizePhone(value: unknown): string {
  let digits = String(value ?? "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function parseOrderInput(raw: unknown): OrderInput {
  if (!raw || typeof raw !== "object") throw new ValidationError("Order details are missing.");
  const r = raw as Record<string, unknown>;
  const rawItems = Array.isArray(r.items) ? r.items : [];
  if (rawItems.length === 0) throw new ValidationError("Your bag is empty.");
  const merged = new Map<string, number>();
  for (const item of rawItems.slice(0, 30)) {
    if (!item || typeof item !== "object") continue;
    const it = item as Record<string, unknown>;
    const id = text(it.id ?? it.productId, 80);
    const qty = Math.round(Number(it.quantity));
    if (!id || !Number.isFinite(qty) || qty < 1) continue;
    merged.set(id, Math.min(10, (merged.get(id) ?? 0) + qty));
  }
  const items = Array.from(merged, ([id, quantity]) => ({ id, quantity }));
  if (items.length === 0) throw new ValidationError("Your bag is empty.");

  const c = (r.customer && typeof r.customer === "object" ? r.customer : {}) as Record<string, unknown>;
  const name = text(c.name, 80);
  const phone = normalizePhone(c.phone);
  const email = text(c.email, 120);
  const address = text(c.address, 300);
  const city = text(c.city, 60);
  const state = text(c.state, 60);
  const pincode = String(c.pincode ?? "").replace(/\D/g, "").slice(0, 6);
  const notes = text(c.notes, 500);

  if (name.length < 2) throw new ValidationError("Please enter your full name.");
  if (!/^[6-9]\d{9}$/.test(phone)) throw new ValidationError("Please enter a valid 10-digit Indian mobile number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ValidationError("Please enter a valid email address.");
  if (address.length < 5) throw new ValidationError("Please enter your complete address.");
  if (city.length < 2) throw new ValidationError("Please enter your city.");
  if (state.length < 2) throw new ValidationError("Please enter your state.");
  if (!/^\d{6}$/.test(pincode)) throw new ValidationError("Please enter a valid 6-digit PIN code.");

  const payment: PaymentMethod = r.payment === "upi" ? "upi" : "cod";

  return { payment, items, customer: { name, phone, email, address, city, state, pincode, notes } };
}

export function parseMessageInput(raw: unknown) {
  if (!raw || typeof raw !== "object") throw new ValidationError("Message details are missing.");
  const r = raw as Record<string, unknown>;
  const name = text(r.name, 80);
  const email = text(r.email, 120);
  const phone = normalizePhone(r.phone);
  const subject = text(r.subject, 120) || "General enquiry";
  const message = text(r.message, 2000);
  if (name.length < 2) throw new ValidationError("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ValidationError("Please enter a valid email address.");
  if (phone && !/^[6-9]\d{9}$/.test(phone)) throw new ValidationError("Please enter a valid 10-digit mobile number.");
  if (message.length < 5) throw new ValidationError("Please write a short message.");
  return { name, email, phone, subject, message };
}

export function parseOrderStatus(raw: unknown): OrderStatus {
  const value = text(raw, 20) as OrderStatus;
  if (!ORDER_STATUSES.includes(value)) throw new ValidationError("Unknown order status.");
  return value;
}

export function parseSettingsPatch(raw: unknown, current: Settings): Settings {
  if (!raw || typeof raw !== "object") throw new ValidationError("Settings are missing.");
  const r = raw as Record<string, unknown>;
  const next: Settings = { ...current, announcements: [...current.announcements] };

  if (Array.isArray(r.announcements)) {
    next.announcements = r.announcements.map((a) => text(a, 140)).filter(Boolean).slice(0, 6);
    if (next.announcements.length === 0) next.announcements = [...current.announcements];
  }
  const strFields: (keyof Settings)[] = [
    "heroEyebrow",
    "heroTitle",
    "heroHighlight",
    "heroText",
    "heroNote",
    "contactEmail",
    "contactPhone",
    "address",
    "whatsapp",
    "instagram",
    "footerNote",
  ];
  for (const key of strFields) {
    if (typeof r[key] === "string") {
      const max = key === "heroText" || key === "footerNote" ? 600 : 160;
      (next[key] as string) = text(r[key], max);
    }
  }
  if (!next.heroTitle || !next.heroHighlight) throw new ValidationError("Hero title and highlight text are required.");
  if (typeof r.shippingFee !== "undefined") next.shippingFee = Math.min(money(r.shippingFee, current.shippingFee), 5000);
  if (typeof r.freeShippingAbove !== "undefined") {
    next.freeShippingAbove = Math.min(money(r.freeShippingAbove, current.freeShippingAbove), 1_000_000);
  }
  if (next.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.contactEmail)) {
    throw new ValidationError("Please enter a valid contact email.");
  }
  if (next.instagram && !/^https?:\/\//.test(next.instagram)) {
    throw new ValidationError("Instagram link must start with https://");
  }
  if (next.whatsapp && !/^\d{10,15}$/.test(next.whatsapp.replace(/\D/g, ""))) {
    throw new ValidationError("WhatsApp number must be 10–15 digits.");
  }
  return next;
}
