# Portfolio

A static portfolio site built with React, TypeScript, Vite and Tailwind CSS.

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/) for dev server and production builds
- [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Getting started

```bash
pnpm install
pnpm dev
```

The dev server runs at <http://localhost:5173>.

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `pnpm dev`      | Start the dev server with HMR        |
| `pnpm build`    | Type-check and build to `dist/`      |
| `pnpm preview`  | Serve the production build locally   |
| `pnpm lint`     | Lint the project with oxlint         |

## Project structure

```
src/
  App.tsx       # Page content and layout
  index.css     # Tailwind import and theme tokens (@theme)
  main.tsx      # App entry point
public/         # Static assets served as-is
```

## Customizing

- **Colors and fonts** are defined as design tokens in the `@theme` block in
  `src/index.css`.
- **Content** lives in `src/App.tsx`; edit the `projects` array to list your
  own work.
- **Page metadata** (title, favicon) is set in `index.html` and `public/`.

## Deploying

`pnpm build` outputs a fully static site to `dist/`, which can be served by any
static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.).
