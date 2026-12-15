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

## Project Screenshots

### Version 1.1 - CSS & Responsive UI

#### Home Page
![Home Page](screenshots/v1.1/home.png)

#### Products Page
![Products Page](screenshots/v1.1/products.png)

#### About Page
![About Page](screenshots/v1.1/about.png)

## Version History

| Version | Description | Status |
|---|---|---|
| v1.0 | Basic Next.js Application | Completed |
| v1.1 | CSS & Responsive UI | Completed |
| v1.2 | Reusable Components | Upcoming |
| v1.3 | Dynamic Product Rendering | Planned |
| v1.4 | Dynamic Routing | Planned |
| v1.5 | Search and Filtering | Planned |
| v1.6 | Shopping Cart | Planned |
| v1.7 | API Integration | Planned |
| v2.0 | Full-Stack E-Commerce | Planned |

## Developer

- **Name:** Mishal
- **University:** American International University-Bangladesh
- **Course:** Advanced Programming in Web Technologies
- **GitHub:** [mishalweb](https://github.com/mishalweb)

