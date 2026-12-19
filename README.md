# Deepamrit

Premium puja essentials storefront with an admin studio.
Built with Next.js (App Router), React, Tailwind CSS v4, Motion and Vercel Blob.

## Pages

- `/` — Home
- `/shop` — All products
- `/product/[slug]` — Product detail
- `/about`, `/contact`, `/checkout`, `/order/[id]`
- `/admin` — Admin studio (login required)

## Local development

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and ADMIN_SESSION_SECRET
npm run dev
```

Open http://127.0.0.1:3000. Admin studio: http://127.0.0.1:3000/admin.

In local development, data is stored as JSON files in `.data/` and uploaded images in `public/uploads/`. Both are gitignored.

## Environment variables

| Name | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Password for `/admin` login |
| `ADMIN_SESSION_SECRET` | Random secret to sign admin session cookies (`openssl rand -hex 32`) |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when a Vercel Blob store is connected (production only) |
| `NEXT_PUBLIC_SITE_URL` | Optional absolute site URL for metadata and sitemap |

## Admin studio

`/admin` lets you manage:

- Overview (revenue, orders, low stock)
- Products (add, edit, images, price, stock, badge, featured)
- Orders (status updates)
- Messages (contact form submissions)
- Settings (store info, shipping, free-shipping threshold, announcement)

Passwords are read from `ADMIN_PASSWORD`. There is no default password.

## Payments

Checkout is Cash on Delivery only. Shipping defaults to ₹49 and is free above ₹499. Both are editable in Admin → Settings.

## Deployment

The project is linked to Vercel with Git auto-deploy: every push to `main` goes live.

- Production data (catalog, orders, messages, uploaded images) is stored in a private Vercel Blob store.
- For manual deploys: `vercel --prod`
- Build: `npm run build`

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run typecheck` — TypeScript check
