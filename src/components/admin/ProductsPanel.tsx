"use client";

import { useDeferredValue, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { Image as ImageIcon, Package, Pencil, Plus, Search, Trash2, Upload, X } from "lucide-react";
import {
  AdminEmpty,
  AdminSwitch,
  Card,
  CloseButton,
  ConfirmDialog,
  PanelHeader,
  SideDrawer,
  Spinner,
} from "./ui";
import { discountPercent, formatINR, slugify } from "@/lib/format";
import type { Product } from "@/lib/types";

type ToastFn = (message: string, kind?: "success" | "error") => void;

type ProductsPanelProps = {
  products: Product[];
  onRefresh: () => Promise<void>;
  toast: ToastFn;
};

type FormState = {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  weight: string;
  price: string;
  mrp: string;
  stock: string;
  badge: string;
  image: string;
  features: string;
  ingredients: string;
  usage: string;
  featured: boolean;
  newArrival: boolean;
  inStock: boolean;
};

const EMPTY_FORM: FormState = {
  name: "",
  slug: "",
  tagline: "",
  description: "",
  category: "",
  weight: "",
  price: "",
  mrp: "",
  stock: "10",
  badge: "",
  image: "",
  features: "",
  ingredients: "",
  usage: "",
  featured: true,
  newArrival: true,
  inStock: true,
};

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

function toForm(product: Product): FormState {
  return {
    name: product.name,
    slug: product.slug,
    tagline: product.tagline,
    description: product.description,
    category: product.category,
    weight: product.weight,
    price: String(product.price),
    mrp: product.mrp ? String(product.mrp) : "",
    stock: String(product.stock),
    badge: product.badge,
    image: product.image,
    features: product.features.join("\n"),
    ingredients: product.ingredients,
    usage: product.usage,
    featured: product.featured,
    newArrival: product.newArrival,
    inStock: product.inStock,
  };
}

async function parseError(response: Response): Promise<string> {
  const data = (await response.json().catch(() => ({}))) as { error?: string };
  return data.error || "Something went wrong. Please try again.";
}

export default function ProductsPanel({ products, onRefresh, toast }: ProductsPanelProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [deleting, setDeleting] = useState<Product | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const p of products) if (!seen.includes(p.category)) seen.push(p.category);
    return seen;
  }, [products]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q),
    );
  }, [products, deferredQuery]);

  /* ---------------- form helpers ---------------- */

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setFormError("");
    setFormOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setForm(toForm(product));
    setSlugTouched(true);
    setFormError("");
    setFormOpen(true);
  };

  const closeForm = () => {
    if (saving) return;
    setFormOpen(false);
    setFormError("");
  };

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (formError) setFormError("");
  };

  const onNameChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));
    if (formError) setFormError("");
  };

  const onUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setFormError("Please choose a JPG, PNG, WebP or AVIF image.");
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setFormError("That image is larger than 6 MB. Please choose a smaller file.");
      return;
    }
    setUploading(true);
    setFormError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      if (!response.ok) throw new Error(await parseError(response));
      const data = (await response.json()) as { url: string };
      setForm((prev) => ({ ...prev, image: data.url }));
      toast("Image uploaded.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const validateForm = (): string | null => {
    if (form.name.trim().length < 2) return "Please enter a product name.";
    if (!form.image.trim()) return "Please upload a product image.";
    if (Number(form.price) <= 0 || !Number.isFinite(Number(form.price))) {
      return "Selling price must be greater than zero.";
    }
    if (!form.category.trim()) return "Please add a category.";
    if (!form.weight.trim()) return "Please add the pack size or weight.";
    if (form.description.trim().length < 10) return "Please add a description of at least 10 characters.";
    if (Number(form.stock) < 0 || !Number.isFinite(Number(form.stock))) return "Stock must be zero or more.";
    return null;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const problem = validateForm();
    if (problem) {
      setFormError(problem);
      return;
    }
    setSaving(true);
    setFormError("");
    const payload = {
      name: form.name,
      slug: slugify(form.slug) || slugify(form.name),
      tagline: form.tagline,
      description: form.description,
      category: form.category,
      weight: form.weight,
      price: Number(form.price),
      mrp: form.mrp === "" ? 0 : Number(form.mrp),
      stock: Number(form.stock),
      badge: form.badge,
      image: form.image,
      features: form.features
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      ingredients: form.ingredients,
      usage: form.usage,
      featured: form.featured,
      newArrival: form.newArrival,
      inStock: form.inStock,
    };
    try {
      const response = await fetch(editing ? `/api/admin/products/${editing.id}` : "/api/admin/products", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(await parseError(response));
      await onRefresh();
      setFormOpen(false);
      toast(editing ? "Product updated." : "Product added to your collection.");
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not save the product.");
    } finally {
      setSaving(false);
    }
  };

  /* ---------------- quick actions ---------------- */

  const toggleAvailability = async (product: Product) => {
    const currentlyAvailable = product.inStock && product.stock > 0;
    if (!currentlyAvailable && product.stock <= 0) {
      toast("Add stock to this product before making it available.", "error");
      return;
    }
    setTogglingId(product.id);
    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, inStock: !currentlyAvailable }),
      });
      if (!response.ok) throw new Error(await parseError(response));
      await onRefresh();
      toast(`${product.name} is now ${currentlyAvailable ? "paused" : "available"}.`);
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not update availability.", "error");
    } finally {
      setTogglingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    setDeleteBusy(true);
    try {
      const response = await fetch(`/api/admin/products/${deleting.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await parseError(response));
      await onRefresh();
      toast(`${deleting.name} was removed.`);
      setDeleting(null);
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not delete the product.", "error");
    } finally {
      setDeleteBusy(false);
    }
  };

  return (
    <div>
      <PanelHeader
        eyebrow="Catalogue"
        title="Your products"
        text="Add new essentials, update prices and stock, or pause a product without deleting it."
        actions={
          <button type="button" onClick={openAdd} className="btn btn-primary btn-sm">
            <Plus className="h-4 w-4" aria-hidden />
            Add product
          </button>
        }
      />

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-clay" aria-hidden />
          <label htmlFor="admin-product-search" className="sr-only">
            Search products
          </label>
          <input
            id="admin-product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products…"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            className="field !min-h-[44px] !w-full !rounded-full !bg-ivory !py-2.5 !pr-11 !pl-10 !text-[16px] sm:!text-[13px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-sand text-clay transition-colors hover:bg-espresso hover:text-cream"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>
        <p className="text-[12px] text-clay">
          Showing <span className="font-semibold text-espresso">{filtered.length}</span> of{" "}
          <span className="font-semibold text-espresso">{products.length}</span> products
        </p>
      </div>

      <Card className="mt-4 overflow-hidden">
        {products.length === 0 ? (
          <AdminEmpty
            icon={<Package className="h-6 w-6" aria-hidden />}
            title="Your shelves are empty."
            text="Add your first product to start selling on your storefront."
            action={
              <button type="button" onClick={openAdd} className="btn btn-primary btn-sm">
                <Plus className="h-4 w-4" aria-hidden />
                Add your first product
              </button>
            }
          />
        ) : filtered.length === 0 ? (
          <AdminEmpty
            icon={<Search className="h-6 w-6" aria-hidden />}
            title="No products match that search."
            text="Try a different product name, category or slug."
            action={
              <button type="button" onClick={() => setQuery("")} className="btn btn-outline btn-sm">
                Clear search
              </button>
            }
          />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[820px] text-left">
                <thead>
                  <tr className="border-b border-espresso/8 bg-cream/45 text-[9.5px] font-bold tracking-[0.14em] text-clay uppercase">
                    <th className="px-5 py-3.5">Product</th>
                    <th className="px-3 py-3.5">Price</th>
                    <th className="px-3 py-3.5">Stock</th>
                    <th className="px-3 py-3.5">Available</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/8">
                  {filtered.map((product) => {
                    const available = product.inStock && product.stock > 0;
                    const off = discountPercent(product.price, product.mrp);
                    return (
                      <tr key={product.id} className="align-middle transition-colors hover:bg-cream/35">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3.5">
                            <div className="relative h-[68px] w-[54px] shrink-0 overflow-hidden rounded-xl bg-sand">
                              <Image src={product.image} alt="" fill sizes="54px" className="object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-semibold text-espresso">{product.name}</p>
                              <p className="mt-0.5 text-[11px] text-clay">
                                {product.category} • {product.weight}
                              </p>
                              <p className="mt-1 text-[10.5px] text-clay/70">/product/{product.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-4">
                          <p className="text-[13.5px] font-semibold text-espresso tabular-nums">
                            {formatINR(product.price)}
                          </p>
                          {off > 0 && (
                            <p className="mt-0.5 text-[11px] text-clay">
                              <span className="line-through">{formatINR(product.mrp)}</span>{" "}
                              <span className="font-semibold text-leaf">{off}% off</span>
                            </p>
                          )}
                        </td>
                        <td className="px-3 py-4">
                          <p className="text-[13.5px] font-semibold text-espresso tabular-nums">{product.stock}</p>
                          <p
                            className={`mt-0.5 text-[11px] ${
                              product.stock <= 0
                                ? "text-maroon"
                                : product.stock <= 5
                                  ? "text-[#8a6625]"
                                  : "text-clay"
                            }`}
                          >
                            {product.stock <= 0 ? "Out of stock" : product.stock <= 5 ? "Low stock" : "In stock"}
                          </p>
                        </td>
                        <td className="px-3 py-4">
                          <div className="flex items-center gap-2.5">
                            <AdminSwitch
                              checked={available}
                              onChange={() => void toggleAvailability(product)}
                              disabled={togglingId === product.id || product.stock <= 0}
                              label={`Toggle availability for ${product.name}`}
                            />
                            <span className="text-[11.5px] font-medium text-clay">
                              {available ? "Live" : product.stock <= 0 ? "Sold out" : "Paused"}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => openEdit(product)}
                              aria-label={`Edit ${product.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-clay transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                            >
                              <Pencil className="h-4 w-4" aria-hidden />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleting(product)}
                              aria-label={`Delete ${product.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-clay transition-colors hover:border-maroon hover:bg-maroon hover:text-cream"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="divide-y divide-espresso/8 md:hidden">
              {filtered.map((product) => {
                const available = product.inStock && product.stock > 0;
                return (
                  <li key={product.id} className="p-4">
                    <div className="flex gap-3.5">
                      <div className="relative h-[76px] w-[60px] shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={product.image} alt="" fill sizes="60px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] leading-tight font-semibold text-espresso">{product.name}</p>
                        <p className="mt-1 text-[11px] text-clay">
                          {product.category} • {product.weight}
                        </p>
                        <div className="mt-2 flex flex-wrap items-baseline gap-2">
                          <span className="text-[13.5px] font-semibold text-espresso">{formatINR(product.price)}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold tracking-[0.06em] uppercase ${
                              product.stock <= 0
                                ? "bg-maroon/8 text-maroon"
                                : product.stock <= 5
                                  ? "bg-gold/15 text-[#83601f]"
                                  : "bg-leaf/10 text-leaf"
                            }`}
                          >
                            {product.stock <= 0 ? "Out of stock" : `${product.stock} in stock`}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <AdminSwitch
                          checked={available}
                          onChange={() => void toggleAvailability(product)}
                          disabled={togglingId === product.id || product.stock <= 0}
                          label={`Toggle availability for ${product.name}`}
                        />
                        <span className="text-[11.5px] font-medium text-clay">
                          {available ? "Available" : product.stock <= 0 ? "Sold out" : "Paused"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-clay transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                        >
                          <Pencil className="h-4 w-4" aria-hidden />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(product)}
                          aria-label={`Delete ${product.name}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-ivory text-clay transition-colors hover:border-maroon hover:bg-maroon hover:text-cream"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Card>

      {/* Add / edit drawer */}
      <SideDrawer open={formOpen} onClose={closeForm} labelledBy="product-form-title" widthClass="sm:max-w-[660px]">
        <div className="flex items-start justify-between gap-4 border-b border-espresso/8 px-5 py-5 sm:px-7">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] text-saffron uppercase">
              {editing ? "Edit product" : "New product"}
            </p>
            <h2
              id="product-form-title"
              className="mt-1 font-display text-[2rem] leading-none font-semibold text-espresso"
            >
              {editing ? editing.name : "Add a product"}
            </h2>
          </div>
          <CloseButton onClick={closeForm} />
        </div>

        <form id="product-form" onSubmit={onSubmit} noValidate className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
          {formError && (
            <div
              role="alert"
              className="rounded-2xl border border-maroon/20 bg-maroon/[0.06] px-4 py-3 text-[13px] font-medium text-maroon"
            >
              {formError}
            </div>
          )}

          {/* Image */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative aspect-[4/5] w-[112px] shrink-0 overflow-hidden rounded-2xl border border-espresso/10 bg-sand">
              {form.image ? (
                <Image src={form.image} alt="Product preview" fill sizes="112px" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-1.5 text-clay">
                  <ImageIcon className="h-6 w-6" aria-hidden />
                  <span className="text-[10px] font-medium tracking-[0.08em] uppercase">No image</span>
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <p className="field-label">Product image *</p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading || saving}
                    className="btn btn-outline btn-sm"
                  >
                    {uploading ? <Spinner /> : <Upload className="h-3.5 w-3.5" aria-hidden />}
                    {uploading ? "Uploading…" : form.image ? "Replace image" : "Upload image"}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(event) => void onUpload(event)}
                    className="hidden"
                    aria-label="Upload product image"
                  />
                  <span className="text-[11px] text-clay">JPG, PNG, WebP or AVIF • up to 6 MB</span>
                </div>
              </div>
              <div>
                <label htmlFor="pf-image-url" className="field-label">
                  Or paste an image path / URL
                </label>
                <input
                  id="pf-image-url"
                  type="text"
                  value={form.image}
                  onChange={(event) => setField("image", event.target.value)}
                  placeholder="/images/products/… or https://…"
                  className="field !py-2.5 text-[12.5px]"
                />
                <p className="mt-1.5 text-[11px] text-clay">Portrait images (4:5) look best on the storefront.</p>
              </div>
            </div>
          </div>

          {/* Basics */}
          <fieldset className="space-y-4">
            <legend className="mb-1 text-[10px] font-bold tracking-[0.2em] text-saffron uppercase">The basics</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="pf-name" className="field-label">
                  Product name *
                </label>
                <input
                  id="pf-name"
                  type="text"
                  value={form.name}
                  onChange={(event) => onNameChange(event.target.value)}
                  placeholder="e.g. Pooja Til Oil 1 L"
                  className="field"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="pf-tagline" className="field-label">
                  Short tagline
                </label>
                <input
                  id="pf-tagline"
                  type="text"
                  value={form.tagline}
                  onChange={(event) => setField("tagline", event.target.value)}
                  placeholder="One warm line shown under the product name"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pf-category" className="field-label">
                  Category *
                </label>
                <input
                  id="pf-category"
                  type="text"
                  list="pf-category-list"
                  value={form.category}
                  onChange={(event) => setField("category", event.target.value)}
                  placeholder="e.g. Puja Oil"
                  className="field"
                />
                <datalist id="pf-category-list">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>
              <div>
                <label htmlFor="pf-weight" className="field-label">
                  Pack size / weight *
                </label>
                <input
                  id="pf-weight"
                  type="text"
                  value={form.weight}
                  onChange={(event) => setField("weight", event.target.value)}
                  placeholder="e.g. 1 Litre or 100 g"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pf-price" className="field-label">
                  Selling price (₹) *
                </label>
                <input
                  id="pf-price"
                  type="number"
                  min={1}
                  step="1"
                  inputMode="decimal"
                  value={form.price}
                  onChange={(event) => setField("price", event.target.value)}
                  placeholder="649"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pf-mrp" className="field-label">
                  MRP (₹) <span className="normal-case opacity-70">(optional)</span>
                </label>
                <input
                  id="pf-mrp"
                  type="number"
                  min={0}
                  step="1"
                  inputMode="decimal"
                  value={form.mrp}
                  onChange={(event) => setField("mrp", event.target.value)}
                  placeholder="749"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pf-stock" className="field-label">
                  Stock quantity *
                </label>
                <input
                  id="pf-stock"
                  type="number"
                  min={0}
                  step="1"
                  inputMode="numeric"
                  value={form.stock}
                  onChange={(event) => setField("stock", event.target.value)}
                  placeholder="10"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="pf-badge" className="field-label">
                  Badge <span className="normal-case opacity-70">(optional)</span>
                </label>
                <input
                  id="pf-badge"
                  type="text"
                  value={form.badge}
                  onChange={(event) => setField("badge", event.target.value)}
                  placeholder="e.g. Bestseller or New"
                  className="field"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="pf-slug" className="field-label">
                  URL slug
                </label>
                <div className="flex items-center overflow-hidden rounded-[0.9rem] border border-espresso/14 bg-[#fffdf8] focus-within:border-saffron focus-within:ring-[3px] focus-within:ring-saffron/15">
                  <span className="shrink-0 border-r border-espresso/10 bg-cream/60 px-3.5 py-3 text-[12.5px] text-clay">
                    /product/
                  </span>
                  <input
                    id="pf-slug"
                    type="text"
                    value={form.slug}
                    onChange={(event) => {
                      setSlugTouched(true);
                      setField("slug", slugify(event.target.value));
                    }}
                    placeholder="pooja-til-oil-1l"
                    className="w-full bg-transparent px-3 py-3 text-[13px] text-espresso outline-none"
                  />
                </div>
              </div>
            </div>
          </fieldset>

          {/* Story */}
          <fieldset className="space-y-4 border-t border-espresso/8 pt-5">
            <legend className="mb-1 text-[10px] font-bold tracking-[0.2em] text-saffron uppercase">Description</legend>
            <div>
              <label htmlFor="pf-description" className="field-label">
                Full description *
              </label>
              <textarea
                id="pf-description"
                rows={4}
                value={form.description}
                onChange={(event) => setField("description", event.target.value)}
                placeholder="Tell customers what makes this product special…"
                className="field resize-y"
              />
            </div>
            <div>
              <label htmlFor="pf-features" className="field-label">
                Highlights <span className="normal-case opacity-70">(one per line)</span>
              </label>
              <textarea
                id="pf-features"
                rows={4}
                value={form.features}
                onChange={(event) => setField("features", event.target.value)}
                placeholder={"Satvik and shudh — made for puja rituals\nBurns clean with a steady flame"}
                className="field resize-y"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pf-ingredients" className="field-label">
                  Ingredients &amp; care
                </label>
                <textarea
                  id="pf-ingredients"
                  rows={3}
                  value={form.ingredients}
                  onChange={(event) => setField("ingredients", event.target.value)}
                  placeholder="Ingredients and storage notes"
                  className="field resize-y"
                />
              </div>
              <div>
                <label htmlFor="pf-usage" className="field-label">
                  How to use
                </label>
                <textarea
                  id="pf-usage"
                  rows={3}
                  value={form.usage}
                  onChange={(event) => setField("usage", event.target.value)}
                  placeholder="Simple usage instructions"
                  className="field resize-y"
                />
              </div>
            </div>
          </fieldset>

          {/* Visibility */}
          <fieldset className="space-y-3 border-t border-espresso/8 pt-5">
            <legend className="mb-1 text-[10px] font-bold tracking-[0.2em] text-saffron uppercase">Visibility</legend>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-espresso/8 bg-cream/50 px-4 py-3.5">
              <div>
                <p className="text-[13px] font-semibold text-espresso">Feature on the home page</p>
                <p className="mt-0.5 text-[11.5px] text-clay">Show this product in the home collection grid.</p>
              </div>
              <AdminSwitch
                checked={form.featured}
                onChange={() => setField("featured", !form.featured)}
                label="Feature on the home page"
              />
            </div>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-espresso/8 bg-cream/50 px-4 py-3.5">
              <div>
                <p className="text-[13px] font-semibold text-espresso">Show in New Arrivals</p>
                <p className="mt-0.5 text-[11.5px] text-clay">
                  Show this product in the New Arrivals section on the home page.
                </p>
              </div>
              <AdminSwitch
                checked={form.newArrival}
                onChange={() => setField("newArrival", !form.newArrival)}
                label="Show in New Arrivals"
              />
            </div>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-espresso/8 bg-cream/50 px-4 py-3.5">
              <div>
                <p className="text-[13px] font-semibold text-espresso">Available for purchase</p>
                <p className="mt-0.5 text-[11.5px] text-clay">
                  Turn off to show the product as sold out on the storefront.
                </p>
              </div>
              <AdminSwitch
                checked={form.inStock}
                onChange={() => setField("inStock", !form.inStock)}
                label="Available for purchase"
              />
            </div>
          </fieldset>
        </form>

        <div className="flex items-center justify-between gap-3 border-t border-espresso/8 bg-cream px-5 py-4 sm:px-7">
          <p className="hidden text-[11.5px] text-clay sm:block">Changes go live on the storefront right away.</p>
          <div className="flex w-full items-center justify-end gap-2.5 sm:w-auto">
            <button type="button" onClick={closeForm} disabled={saving} className="btn btn-outline btn-sm flex-1 sm:flex-none">
              Cancel
            </button>
            <button
              type="submit"
              form="product-form"
              disabled={saving || uploading}
              className="btn btn-primary btn-sm flex-1 sm:flex-none"
            >
              {saving ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : editing ? (
                "Save changes"
              ) : (
                "Add product"
              )}
            </button>
          </div>
        </div>
      </SideDrawer>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(deleting)}
        title={deleting ? `Delete ${deleting.name}?` : "Delete product?"}
        description="This removes the product from your storefront and catalogue. Past orders keep their own copy of the item. This cannot be undone."
        confirmLabel="Delete product"
        busy={deleteBusy}
        onCancel={() => {
          if (!deleteBusy) setDeleting(null);
        }}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}
