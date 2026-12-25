# Aurum Interiors

Responsive React + Vite landing page for a POP ceiling, painting, and decorative lighting business, with WhatsApp quote integration.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customization

Edit the client details at the top of `src/App.jsx`:

- `NAME` — business name
- `PHONE` — WhatsApp number in international format (digits only, e.g. `919876543210`)
- `PHONE_DISPLAY` — formatted phone number shown in the footer

## Deployment (Vercel)

Configured via `vercel.json` with Vite (`dist` output) and SPA fallback rewrites. Connect this repository in Vercel to deploy automatically on push to `main`.
