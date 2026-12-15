# ABC E-Commerce — Version 1.1

APWT classroom project: Next.js, React, TypeScript and plain CSS.

## Run locally (PowerShell)

Extract the ZIP to a separate folder, open the `abc-ecommerce` folder in VS Code, and run:

```powershell
npm install
npm run dev
```

Use Node.js 20.9+ (22 recommended). Open http://localhost:3000/home.
Routes: `/home`, `/products`, `/about`. `/` redirects to `/home`.

## Version history

- v1.0: Basic routing, hardcoded products, classroom layout.
- v1.1: Pure CSS, responsive layout, active navigation, welcome section, styled product table, about content, footer and removal of the Tailwind-specific Turbopack loader. Product IDs, names and prices are unchanged.

The existing Header, Navbar and Footer components are retained for a future refactor; pages currently use their own markup. Company copy is illustrative and BDT is assumed.

## Add to existing Git repository after testing

Copy `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/home/page.tsx`, `app/products/page.tsx`, `app/about/page.tsx`, `next.config.mjs`, `package.json`, and `README.md` into the existing `FINAL TERM/abc-ecommerce` folder. In that existing folder run `npm install` to update its lockfile; retain other original files (e.g., public assets and config files). Run `npm run build` and test the routes before committing. Do not copy `.next`, `node_modules` or any new `.git` directory.

```bash
git status
git add app/globals.css app/layout.tsx app/page.tsx app/home/page.tsx app/products/page.tsx app/about/page.tsx next.config.mjs package.json package-lock.json README.md
git diff --cached --stat
git commit -m "ABC E-Commerce v1.1 - Add CSS and responsive UI"
git push origin main
```

Original v1.0 remains in Git history. This standalone ZIP intentionally excludes generated files, dependencies and the original repository-specific extras. `npm install` generates a package lock.
