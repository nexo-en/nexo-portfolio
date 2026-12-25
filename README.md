# nexo-portfolio

Bilingual (**EN / UA**) frontend engineering portfolio built with **React 19**, **TypeScript (strict)**, **Vite**, and **SCSS Modules**, featuring embedded live interactive demos of three production-style web applications.

## Highlights

- **Strict TypeScript** (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) with typed i18n schemas and domain models.
- **Modular SCSS Architecture** using centralized design tokens (`_tokens.scss`), reusable responsive mixins (`_mixins.scss`), and scoped `.module.scss` stylesheets.
- **Persistent EN / UA Localization** stored in `localStorage`.
- **Embedded Interactive Demos** accessible via hash routing (`#demo/pulsemetrics`, `#demo/linearity`, `#demo/nordcraft`) so clients can inspect live UI engineering in a single deployment.

## Project Structure

```text
src/
├── assets/          # Optimized static imagery
├── components/      # Scoped UI sections (Navbar, Hero, Projects, Engineering, Contact)
├── demos/           # Embedded interactive showcase applications
├── hooks/           # Reusable hooks (useLocalStorage, useHashRoute)
├── i18n/            # Strictly typed EN / UA translation dictionaries
└── styles/          # Global resets, SCSS tokens, and mixins
```

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Ready for zero-config static deployment on **Vercel**, **Netlify**, or **Cloudflare Pages** (`npm run build` -> `dist/`).
