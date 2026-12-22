# Brownie Bakery

A responsive bakery storefront starter for Brownie Bakery, Sion, Mumbai. It includes the editorial storefront, sample catalog, product options, browser-persisted cart and a WhatsApp order-enquiry form. Supabase schema/client setup is included as a foundation; Razorpay and secure order creation are **not yet wired**. This is not production-ready.

## Run locally

1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local` and fill any values you have. The storefront runs without Supabase; WhatsApp enquiry requires `NEXT_PUBLIC_BAKERY_WHATSAPP` in international digits without `+`.
3. Run `npm install`, then `npm run dev` and open http://localhost:3000.
4. Use `npm run build` to check a production build.

## Supabase

Create a Supabase project, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`, then apply `supabase/migrations/202612220001_initial_schema.sql` using the Supabase CLI or SQL editor. The migration creates the requested tables, relationships, indexes, enums and baseline RLS policies. Never put `SUPABASE_SERVICE_ROLE_KEY` in a `NEXT_PUBLIC_` variable or browser code.

The first administrator must be provisioned by a trusted operator: create the account through Supabase Auth, then use the SQL editor as project owner to set that user's `profiles.role` to `admin`. Do not add public admin registration. Create the profile row from a trusted server-side provisioning process; never allow customers to change their own role. Review and test RLS policies before storing real customer data.

## Payments and ordering status

WhatsApp submissions are enquiries only and never mean a confirmed or paid order. Razorpay credentials in `.env.example` are placeholders; checkout creation, signature verification, webhook verification, idempotency, and server-side trusted price recalculation remain to be implemented. Keep Razorpay in test mode until those server routes and webhook checks are complete and verified.

## Deployment

Deploy the repository to Vercel, configure the same environment variables in the project settings, and set `NEXT_PUBLIC_SITE_URL` to the deployed origin. Configure Supabase redirect URLs and storage policies before enabling accounts or uploads. Add the custom domain in Vercel and verify DNS/HTTPS. No live Supabase project, Razorpay account, verified contact details, or production deployment is configured by this starter.

## Current limitations

- Catalog data is sample data in `lib/products.ts` until the Supabase product query is connected.
- Product image URLs are temporary Unsplash imagery.
- Product variant pricing is demo pricing and needs authoritative database-driven pricing.
- Coupon, admin dashboard, image upload, customer/order management, reviews and Razorpay flows remain unimplemented.
- Real shop address, phone, opening hours and verified testimonials were intentionally not invented.
