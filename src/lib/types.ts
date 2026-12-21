export type Product = {
  id: string;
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
  createdAt: string;
};

export type Settings = {
  announcements: string[];
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroText: string;
  heroNote: string;
  shippingFee: number;
  freeShippingAbove: number;
  contactEmail: string;
  contactPhone: string;
  address: string;
  whatsapp: string;
  instagram: string;
  footerNote: string;
};

export type Catalog = {
  version: number;
  products: Product[];
  settings: Settings;
};

export type OrderStatus =
  | "new"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "cod" | "upi";

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: "Cash on Delivery",
  upi: "UPI / QR Code",
};

export type OrderItem = {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  weight: string;
  quantity: number;
};

export type Customer = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
};

export type Order = {
  id: string;
  createdAt: string;
  updatedAt: string;
  customer: Customer;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  payment: PaymentMethod;
  status: OrderStatus;
};

export type Message = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
};

export type AdminData = {
  catalog: Catalog;
  orders: Order[];
  messages: Message[];
};

export const ORDER_STATUSES: OrderStatus[] = [
  "new",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "New",
  confirmed: "Confirmed",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};
