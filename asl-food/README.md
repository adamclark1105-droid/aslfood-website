# Asl Food — informational website (future-ready for online sales)

This is a **read-only** informational website for **Asl Food** (confectionery ingredients store).

- **No checkout yet** (no cart/orders/payments implemented)
- **Prepared architecture** for future online sales
- **Catalog is 1C-driven**: categories, products, prices, images, stock per branch

## Local development

```bash
cd asl-food
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## 1C integration configuration

The site fetches data server-side from 1C via HTTP/REST.

- **Configure base URL** in `.env.local`:
  - `ONEC_BASE_URL=https://your-onec-host/api`
- **Optional auth**:
  - `ONEC_API_KEY=...` (Bearer token)
- **Cache / revalidation**:
  - `ONEC_REVALIDATE_SECONDS=30` (default)
  - set to `0` for “real-time” (no cache)

### Placeholder endpoints (IMPORTANT)

This codebase **does not generate mock products**.

It expects 1C to expose an endpoint similar to:

- `GET /catalog` → returns JSON shaped like:
  - `categories: [{ id, name }]`
  - `products: [{ id, name, categoryId, price, imageUrl?, stockByBranch? }]`

See `src/services/onec/catalog.ts` (`OneCCatalogResponse`) and adapt it to your real 1C API.

## Branches

Branches are configured in `src/lib/branches.ts`.

- **Andijon** is marked as **not connected to 1C** (graceful fallback UI).
- Add real Yandex Maps links in `src/lib/branches.ts` (`mapUrl`).

## Where to change hosting/domain later

- **Domain**: configure in your hosting provider + DNS.
- **Runtime env vars** (`ONEC_BASE_URL`, etc.): configure in your hosting environment (Vercel/Render/Docker/K8s).
- **`metadataBase`**: update in `src/app/layout.tsx` when you know the final production domain.

## API endpoint (future-ready)

The site also exposes:

- `GET /api/catalog?lang=uz|ru`

It returns the normalized catalog result (ok/error) and can be reused by future client features.
