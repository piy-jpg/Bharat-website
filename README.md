# Bharat Sarees

Bharat Sarees is a static storefront with an Express/SQLite API and a separate Shopify theme implementation.

## Repository layout

```text
frontend/                 Static storefront pages and browser assets
  assets/                 CSS, JavaScript, and images
backend/                  Express API
  src/                    API source code
  data/                   Local SQLite data (ignored by Git)
integrations/shopify-theme/  Shopify Liquid theme
archive/prototypes/       Earlier experiments kept out of production code
render.yaml               Render deployment configuration for the API
vercel.json               Vercel configuration for the frontend
```

## Run locally

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The API and storefront are then available at `http://localhost:3001`. The health endpoint is at `/api/health`.

## Deploy

- **Frontend:** Deploy this repository to Vercel. It serves `frontend/` and proxies `/api` and `/webhooks` according to `vercel.json`.
- **Backend:** Deploy with Render using `render.yaml`; set its environment variables in Render rather than committing `.env`.
- **Shopify:** Upload or develop the theme from `integrations/shopify-theme/` using the Shopify CLI.

## Notes

Do not commit `.env`, `node_modules`, or SQLite databases. Use `backend/.env.example` as the template for local configuration.
