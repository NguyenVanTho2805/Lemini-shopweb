# Lemini Shop

Full-stack e-commerce platform for a Vietnamese hand-embroidery brand (storefront brand name: **Lemini**). The repository contains two independent Next.js applications that share one Supabase (PostgreSQL) database.

| App | Folder | Dev port | Purpose |
|---|---|---|---|
| Storefront | `User/` | 3000 | Customer-facing shop |
| Admin dashboard | `Admin/` | 3001 | Back-office management |

**Live demo (storefront):** https://lemini-shopweb-z5rx.vercel.app

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Supabase: PostgreSQL database and user authentication (email/password, OAuth)
- VNPay payment gateway (HMAC-SHA512 signed requests and return-URL verification)
- Cloudinary for product image uploads
- Railway deployment config (`railway.toml` in each app)

## Features

**Storefront (`User/`)**
- Product catalog with filtering and sorting, product detail pages, collections
- Cart and wishlist, checkout with VNPay, payment success/failure pages
- Customer account: profile, order history, wishlist
- Content pages: blog, about, FAQ, shipping, returns, contact

**Admin dashboard (`Admin/`)**
- Product management (create, edit, detail) and categories
- Inventory tracking with stock log
- Order management, customer list
- Promotions and customer review moderation
- Analytics overview and shop settings

## Getting started

Requires Node.js 20.9 or later.

```bash
# Storefront
cd User
npm install
npm run dev          # http://localhost:3000

# Admin dashboard (in a second terminal)
cd Admin
npm install
npm run dev          # http://localhost:3001
```

### Environment variables

Create a `.env.local` file in each app (`Admin/.env.example` lists the admin variables).

| Variable | Used by | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | User | Supabase project URL and public key |
| `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` | Admin | Supabase server-side access |
| `VNPAY_TMN_CODE`, `VNPAY_HASH_SECRET` | User | VNPay merchant credentials |
| `NEXT_PUBLIC_URL` | User | Public base URL (VNPay return URL) |
| `NEXT_PUBLIC_ADMIN_API` | User | Base URL of the admin API |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_EMAIL` | Admin | Admin login |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Admin | Image uploads |
| `CORS_ORIGIN` | Admin | Allowed origin for the storefront |

### Database

Run the SQL in `Admin/supabase/schema.sql` and `User/supabase/schema.sql` in the Supabase SQL editor to create the tables.

## Project structure

See [STRUCTURE.md](STRUCTURE.md) for a detailed file-by-file map (in Vietnamese).

## Author

Nguyen Van Tho — [github.com/NguyenVanTho2805](https://github.com/NguyenVanTho2805)
