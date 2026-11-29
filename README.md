# React + Vite

## Search setup for deployment

`npm run build` generates HTML for each route, along with `dist/sitemap.xml` and `dist/robots.txt`.
The build uses the portfolio URL in `portfolio_data.json` by default. When switching domains, set
`SEO_SITE_URL` to the primary HTTPS origin in the production build environment and redeploy.
If the previous domain was public, permanently redirect its URLs to the corresponding paths on the new domain.

Verify the domain in [Google Search Console](https://search.google.com/search-console/), submit
`/sitemap.xml`, and use URL Inspection to request indexing for the homepage and `/explore`.
Those are the two search landing pages. Contact and booking stay available through the site navigation.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
