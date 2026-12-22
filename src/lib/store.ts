import { randomUUID, randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";
import { getDataKv } from "./kv";
import { getDb } from "./d1";
import { defaultCatalog, DEFAULT_SETTINGS } from "./defaults";
import {
  parseProductInput,
  ValidationError,
  type OrderInput,
  type ProductInput,
} from "./validation";
import type {
  Catalog,
  Message,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  Settings,
} from "./types";
import { defaultCatalog as seed } from "./defaults";

const CATALOG_PATH = "data/catalog.json";
const ORDERS_PATH = "data/orders.json";
const MESSAGES_PATH = "data/messages.json";
const DATA_DIR = path.join(process.cwd(), ".data");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

function useRemoteStore(): boolean {
  return Boolean(process.env.VERCEL) || process.env.USE_REMOTE_STORE === "true";
}

/* ------------------------------------------------------------------ */
/* Low-level JSON storage: Vercel Blob (private) in production,        */
/* local .data/ files during development.                              */
/* ------------------------------------------------------------------ */

let queue: Promise<unknown> = Promise.resolve();

function withLock<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

async function readJson<T>(pathname: string): Promise<T | null> {
  const kv = await getDataKv();
  if (kv) {
    const text = await kv.get(pathname, "text");
    return text === null ? null : (JSON.parse(text) as T);
  }
  if (!useRemoteStore()) {
    try {
      const file = await readFile(path.join(DATA_DIR, pathname.replace(/^data\//, "")), "utf8");
      return JSON.parse(file) as T;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  }
  const result = await get(pathname, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200) return null;
  const raw = await new Response(result.stream).text();
  return JSON.parse(raw) as T;
}

async function writeJson(pathname: string, data: unknown): Promise<void> {
  const kv = await getDataKv();
  if (kv) {
    await kv.put(pathname, JSON.stringify(data, null, 2));
    return;
  }
  if (!useRemoteStore()) {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(
      path.join(DATA_DIR, pathname.replace(/^data\//, "")),
      JSON.stringify(data, null, 2),
      "utf8",
    );
    return;
  }
  await put(pathname, JSON.stringify(data, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

function normalizeProduct(raw: Partial<Product>): Product {
  return {
    id: String(raw.id ?? randomUUID()),
    slug: String(raw.slug ?? ""),
    name: String(raw.name ?? ""),
    tagline: String(raw.tagline ?? ""),
    description: String(raw.description ?? ""),
    price: Number(raw.price) || 0,
    mrp: Number(raw.mrp) || 0,
    weight: String(raw.weight ?? ""),
    category: String(raw.category ?? ""),
    image: String(raw.image ?? "/images/logo-mark.png"),
    badge: String(raw.badge ?? ""),
    featured: Boolean(raw.featured),
    newArrival: raw.newArrival === undefined ? true : Boolean(raw.newArrival),
    inStock: raw.inStock !== false,
    stock: Number.isFinite(Number(raw.stock)) ? Number(raw.stock) : 0,
    features: Array.isArray(raw.features) ? raw.features.map(String) : [],
    ingredients: String(raw.ingredients ?? ""),
    usage: String(raw.usage ?? ""),
    createdAt: String(raw.createdAt ?? new Date().toISOString()),
  };
}

function normalizeCatalog(raw: Partial<Catalog> | null): Catalog {
  const base = defaultCatalog();
  if (!raw || !Array.isArray(raw.products)) return base;
  const rawSettings = (raw.settings ?? {}) as Partial<Settings>;
  const announcements =
    Array.isArray(rawSettings.announcements) && rawSettings.announcements.length > 0
      ? rawSettings.announcements.map(String).filter(Boolean)
      : base.settings.announcements;
  return {
    version: Number(raw.version) || 1,
    products: raw.products.map(normalizeProduct),
    settings: { ...base.settings, ...rawSettings, announcements },
  };
}

async function readCatalogStrict(): Promise<Catalog> {
  const raw = await readJson<Catalog>(CATALOG_PATH);
  return normalizeCatalog(raw);
}

/** Strict read for the admin studio: surfaces storage errors instead of silently using defaults. */
export async function getCatalogStrict(): Promise<Catalog> {
  return readCatalogStrict();
}

/** Storefront read: falls back to the built-in catalogue if storage is unavailable. */
export async function getCatalog(): Promise<Catalog> {
  try {
    return await readCatalogStrict();
  } catch (error) {
    console.error("[store] Could not read catalogue, using defaults:", error);
    return defaultCatalog();
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const catalog = await getCatalog();
  return catalog.products.find((p) => p.slug === slug) ?? null;
}

function uniqueSlug(base: string, products: Product[], ignoreId?: string): string {
  const root = base || "product";
  let slug = root;
  let n = 2;
  while (products.some((p) => p.slug === slug && p.id !== ignoreId)) {
    slug = `${root}-${n++}`;
  }
  return slug;
}

export async function createProduct(raw: unknown): Promise<Product> {
  const input: ProductInput = parseProductInput(raw);
  return withLock(async () => {
    const catalog = await readCatalogStrict();
    const product: Product = {
      ...input,
      slug: uniqueSlug(input.slug, catalog.products),
      id: randomUUID().slice(0, 8),
      createdAt: new Date().toISOString(),
    };
    catalog.products.unshift(product);
    await writeJson(CATALOG_PATH, catalog);
    return product;
  });
}

export async function updateProduct(id: string, raw: unknown): Promise<Product> {
  const input: ProductInput = parseProductInput(raw);
  return withLock(async () => {
    const catalog = await readCatalogStrict();
    const index = catalog.products.findIndex((p) => p.id === id);
    if (index === -1) throw new ValidationError("Product not found.");
    const existing = catalog.products[index];
    const updated: Product = {
      ...existing,
      ...input,
      slug: uniqueSlug(input.slug, catalog.products, id),
      id: existing.id,
      createdAt: existing.createdAt,
    };
    catalog.products[index] = updated;
    await writeJson(CATALOG_PATH, catalog);
    return updated;
  });
}

export async function deleteProduct(id: string): Promise<void> {
  await withLock(async () => {
    const catalog = await readCatalogStrict();
    const next = catalog.products.filter((p) => p.id !== id);
    if (next.length === catalog.products.length) throw new ValidationError("Product not found.");
    catalog.products = next;
    await writeJson(CATALOG_PATH, catalog);
  });
}

export async function updateSettings(next: Settings): Promise<Settings> {
  return withLock(async () => {
    const catalog = await readCatalogStrict();
    catalog.settings = next;
    await writeJson(CATALOG_PATH, catalog);
    return catalog.settings;
  });
}

/* ------------------------------------------------------------------ */
/* Orders                                                              */
/* ------------------------------------------------------------------ */

const ORDER_COLUMNS =
  "id, created_at, updated_at, status, payment, customer_name, customer_phone, total, data";

async function readOrdersFromDb(): Promise<Order[]> {
  const db = await getDb();
  if (!db) return [];
  const { results } = await db
    .prepare("SELECT data FROM orders ORDER BY created_at DESC")
    .all<{ data: string }>();
  return (results ?? []).map((row) => JSON.parse(row.data) as Order);
}

export async function getOrders(): Promise<Order[]> {
  const db = await getDb();
  if (db) {
    try {
      return await readOrdersFromDb();
    } catch (error) {
      console.error("[store] D1 orders read failed, falling back to KV:", error);
    }
  }
  const raw = await readJson<Order[]>(ORDERS_PATH);
  return Array.isArray(raw) ? raw : [];
}

function newOrderId(existing: Order[]): string {
  for (let i = 0; i < 10; i++) {
    const id = `DP-${randomBytes(3).toString("hex").toUpperCase()}`;
    if (!existing.some((o) => o.id === id)) return id;
  }
  return `DP-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function createOrder(input: OrderInput): Promise<Order> {
  return withLock(async () => {
    const catalog = await readCatalogStrict();
    const orders = await getOrders();

    const items: OrderItem[] = [];
    for (const line of input.items) {
      const product = catalog.products.find((p) => p.id === line.id);
      if (!product) throw new ValidationError("One of the products in your bag is no longer available.");
      if (!product.inStock || product.stock < line.quantity) {
        throw new ValidationError(
          product.stock <= 0
            ? `${product.name} is currently sold out. Please remove it from your bag.`
            : `Only ${product.stock} unit(s) of ${product.name} are available. Please update the quantity.`,
        );
      }
      items.push({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        image: product.image,
        price: product.price,
        weight: product.weight,
        quantity: line.quantity,
      });
    }

    const subtotal = Math.round(items.reduce((sum, it) => sum + it.price * it.quantity, 0) * 100) / 100;
    const settings = catalog.settings ?? DEFAULT_SETTINGS;
    const freeAbove = Number(settings.freeShippingAbove) || 0;
    const shipping = freeAbove > 0 && subtotal >= freeAbove ? 0 : Number(settings.shippingFee) || 0;
    const now = new Date().toISOString();
    const order: Order = {
      id: newOrderId(orders),
      createdAt: now,
      updatedAt: now,
      customer: input.customer,
      items,
      subtotal,
      shipping,
      total: Math.round((subtotal + shipping) * 100) / 100,
      payment: input.payment === "upi" ? "upi" : "cod",
      status: "new",
    };

    // Reserve stock for the new order.
    for (const line of input.items) {
      const product = catalog.products.find((p) => p.id === line.id);
      if (product) {
        product.stock = Math.max(0, product.stock - line.quantity);
      }
    }

    const db = await getDb();
    if (db) {
      try {
        await db
          .prepare(`INSERT INTO orders (${ORDER_COLUMNS}) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .bind(
            order.id,
            order.createdAt,
            order.updatedAt,
            order.status,
            order.payment,
            order.customer.name,
            order.customer.phone,
            order.total,
            JSON.stringify(order),
          )
          .run();
        await writeJson(CATALOG_PATH, catalog);
        return order;
      } catch (error) {
        console.error("[store] D1 order insert failed, falling back to KV:", error);
        await writeJson(CATALOG_PATH, catalog);
      }
    }

    orders.unshift(order);
    await writeJson(ORDERS_PATH, orders);
    await writeJson(CATALOG_PATH, catalog);
    return order;
  });
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  return withLock(async () => {
    const db = await getDb();
    if (db) {
      try {
        const row = await db
          .prepare("SELECT data FROM orders WHERE id = ?")
          .bind(id)
          .first<{ data: string }>();
        if (row) {
          const order = JSON.parse(row.data) as Order;
          order.status = status;
          order.updatedAt = new Date().toISOString();
          await db
            .prepare("UPDATE orders SET status = ?, updated_at = ?, data = ? WHERE id = ?")
            .bind(order.status, order.updatedAt, JSON.stringify(order), id)
            .run();
          return order;
        }
        // Not in D1: fall through to KV so older orders can still be updated.
      } catch (error) {
        console.error("[store] D1 order update failed, falling back to KV:", error);
      }
    }
    const orders = await getOrders();
    const order = orders.find((o) => o.id === id);
    if (!order) throw new ValidationError("Order not found.");
    order.status = status;
    order.updatedAt = new Date().toISOString();
    await writeJson(ORDERS_PATH, orders);
    return order;
  });
}

/* ------------------------------------------------------------------ */
/* Contact messages                                                    */
/* ------------------------------------------------------------------ */

export async function getMessages(): Promise<Message[]> {
  const db = await getDb();
  if (db) {
    try {
      const { results } = await db
        .prepare("SELECT data FROM messages ORDER BY created_at DESC")
        .all<{ data: string }>();
      return (results ?? []).map((row) => JSON.parse(row.data) as Message);
    } catch (error) {
      console.error("[store] D1 messages read failed, falling back to KV:", error);
    }
  }
  const raw = await readJson<Message[]>(MESSAGES_PATH);
  return Array.isArray(raw) ? raw : [];
}

export async function createMessage(input: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<Message> {
  return withLock(async () => {
    const messages = await getMessages();
    const entry: Message = {
      id: randomUUID().slice(0, 8),
      createdAt: new Date().toISOString(),
      read: false,
      ...input,
    };
    const db = await getDb();
    if (db) {
      try {
        await db
          .prepare("INSERT INTO messages (id, created_at, read, data) VALUES (?, ?, ?, ?)")
          .bind(entry.id, entry.createdAt, entry.read ? 1 : 0, JSON.stringify(entry))
          .run();
        return entry;
      } catch (error) {
        console.error("[store] D1 message insert failed, falling back to KV:", error);
      }
    }
    messages.unshift(entry);
    await writeJson(MESSAGES_PATH, messages);
    return entry;
  });
}

export async function updateMessage(id: string, patch: { read?: boolean }): Promise<Message> {
  return withLock(async () => {
    const db = await getDb();
    if (db) {
      try {
        const row = await db
          .prepare("SELECT data FROM messages WHERE id = ?")
          .bind(id)
          .first<{ data: string }>();
        if (row) {
          const message = JSON.parse(row.data) as Message;
          if (typeof patch.read === "boolean") message.read = patch.read;
          await db
            .prepare("UPDATE messages SET read = ?, data = ? WHERE id = ?")
            .bind(message.read ? 1 : 0, JSON.stringify(message), id)
            .run();
          return message;
        }
      } catch (error) {
        console.error("[store] D1 message update failed, falling back to KV:", error);
      }
    }
    const messages = await getMessages();
    const message = messages.find((m) => m.id === id);
    if (!message) throw new ValidationError("Message not found.");
    if (typeof patch.read === "boolean") message.read = patch.read;
    await writeJson(MESSAGES_PATH, messages);
    return message;
  });
}

export async function deleteMessage(id: string): Promise<void> {
  await withLock(async () => {
    const db = await getDb();
    if (db) {
      try {
        const result = await db.prepare("DELETE FROM messages WHERE id = ?").bind(id).run();
        if (result.success !== false) return;
      } catch (error) {
        console.error("[store] D1 message delete failed, falling back to KV:", error);
      }
    }
    const messages = await getMessages();
    const next = messages.filter((m) => m.id !== id);
    if (next.length === messages.length) throw new ValidationError("Message not found.");
    await writeJson(MESSAGES_PATH, next);
  });
}

/* ------------------------------------------------------------------ */
/* Media uploads                                                       */
/* ------------------------------------------------------------------ */

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export async function saveMedia(file: File): Promise<string> {
  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new ValidationError("Please upload a JPG, PNG, WebP or AVIF image.");
  if (file.size > 6 * 1024 * 1024) throw new ValidationError("Image must be 6 MB or smaller.");
  const filename = `${randomUUID()}.${ext}`;

  const kv = await getDataKv();
  if (kv) {
    const buffer = Buffer.from(await file.arrayBuffer());
    await kv.put(`media/${filename}`, buffer.toString("base64"));
    return `/api/media/media/${filename}`;
  }

  if (!useRemoteStore()) {
    await mkdir(UPLOADS_DIR, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOADS_DIR, filename), buffer);
    return `/uploads/${filename}`;
  }

  const pathname = `media/${filename}`;
  await put(pathname, file, {
    access: "private",
    addRandomSuffix: false,
    contentType: file.type,
  });
  return `/api/media/${pathname}`;
}

export { seed as seedCatalog };
