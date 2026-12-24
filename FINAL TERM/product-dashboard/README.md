# 📦 StockFlow — Product Inventory Management

![Version](https://img.shields.io/badge/Version-2.1-1e3a5f)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

StockFlow helps users track stock, search by product name, filter by category and manage products. The Next.js dashboard uses Axios to call a NestJS API backed by PostgreSQL and TypeORM.

![StockFlow dashboard with six products and 100 units](screenshots/v2.0/home.webp)

## What changed in v2.1

- [About StockFlow](screenshots/v2.1/about.webp) follows a stock update from the dashboard through the API to PostgreSQL and lists the full technology stack.
- [Help and FAQs](screenshots/v2.1/help.webp) answers ten questions about finding and managing products, calculating stock and troubleshooting errors.

## What changed in v2.0

- Replaced the local product list with API requests. The dashboard calculates product counts and total stock from the returned records.
- Added a shared form for creating and editing products, including validation for required fields, positive prices and non-negative whole stock quantities.
- Added quick price and stock updates, status toggling and a confirmation dialog before deletion.
- Added search, category pages and separate messages for empty results, unavailable products and unknown routes.

## Run locally

Clone the repository and open two PowerShell terminals at its root.

```powershell
git clone https://github.com/mishalweb/Advanced-Programming-In-Web-Technology.git
Set-Location ".\Advanced-Programming-In-Web-Technology"
```

### 1. Start the API

Use a dedicated local PostgreSQL database and a user with permission to create tables. TypeORM schema synchronization is enabled for this lab. Keep both environment files out of Git.

Create `MID TERM/LAB TASK 04/.env` with your local connection settings. Replace the example credentials.

```dotenv
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=stockflow_user
DB_PASSWORD=replace_with_local_password
DB_DATABASE=product_inventory_db
PORT=4000
```

```powershell
Set-Location ".\MID TERM\LAB TASK 04"
npm ci
npm run start:dev
```

Check [GET /products](http://localhost:4000/products). A new database can return an empty list. Use **Add Product** in the dashboard to create your first record.

### 2. Start the dashboard

Create `FINAL TERM/product-dashboard/.env.local` with this line.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:4000
```

In the second terminal, run

```powershell
Set-Location ".\FINAL TERM\product-dashboard"
npm ci
npm run dev
```

Open [StockFlow](http://localhost:3000). For a production preview, stop the frontend development server and run `npm run lint`, `npm run build` and `npm start` in order.

## Pages and screenshots from v2.0

The examples show different moments during testing. Quick Update temporarily changed the iPhone price and stock. The status example shows the restored values.

| Page or action | Screenshot |
|---|---|
| `/` | [Dashboard and inventory totals](screenshots/v2.0/home.webp) |
| `/products` | [All products and inventory actions](screenshots/v2.0/products.webp) |
| `/products/1` | [Product details and timestamps](screenshots/v2.0/product-details.webp) |
| `/products/new` | [Add a product](screenshots/v2.0/add-product.webp) |
| `/products/1/edit` | [Edit a product](screenshots/v2.0/edit-product.webp) |
| `/products/category/Electronics` | [Electronics category](screenshots/v2.0/category.webp) |
| `/products` | [Search for iPhone](screenshots/v2.0/search.webp) |
| `/products` | [No matches for Samsung](screenshots/v2.0/empty-search.webp) |
| `/products/new` | [Required name validation](screenshots/v2.0/validation.webp) |
| `/products/1` | [Price and stock update confirmation](screenshots/v2.0/quick-update.webp) |
| `/products/1` | [Inactive product with an Activate button](screenshots/v2.0/toggle-status.webp) |
| `/products` | [Delete confirmation before removal](screenshots/v2.0/delete-confirmation.webp) |
| `/about` | [About StockFlow](screenshots/v2.0/about.webp) |
| `/help` | [Help and FAQs](screenshots/v2.0/help.webp) |
| `/products/999` | [Missing product ID 999](screenshots/v2.0/product-unavailable.webp) |
| `/unknown-page` | [Unknown route and navigation options](screenshots/v2.0/404.webp) |

## Product API

| Method | Path | Action |
|---|---|---|
| GET | `/products` | List products, newest first |
| GET | `/products/search?keyword=iPhone` | Search names without regard to case |
| GET | `/products/category/:cat` | Match a category |
| GET | `/products/:id` | Get one product |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Replace all editable fields |
| PATCH | `/products/:id` | Update selected fields |
| PATCH | `/products/:id/toggle` | Switch between active and inactive |
| DELETE | `/products/:id` | Permanently remove a product |

For POST and PUT, supply `name`, `price` and `category`. On PUT, omitted optional fields reset to their defaults. Description becomes null, stock becomes zero and active status becomes true. Use PATCH to preserve omitted values.

## Lab progress and versions

| Lab | Topic | Version |
|---|---|---|
| 01 | Components, routing and local inventory | [v1.0](https://github.com/mishalweb/Advanced-Programming-In-Web-Technology/tree/stockflow-v1.0) |
| 02 | Axios integration and full-stack CRUD | [v2.0](https://github.com/mishalweb/Advanced-Programming-In-Web-Technology/tree/stockflow-v2.0) |
| 03 | Tailwind CSS refinements and dark mode | Planned |
| 04 | CSR, SSR and SSG | Planned |

<details>
<summary>View the six original v1.0 screenshots</summary>

### 01. Home Dashboard

![Home Dashboard](screenshots/v1.0/home.png)

### 02. Product Inventory

![Product Inventory](screenshots/v1.0/products.png)

### 03. Product Details

![Product Details](screenshots/v1.0/product-details.png)

### 04. About Page

![About Page](screenshots/v1.0/about.png)

### 05. Help and FAQ

![Help Page](screenshots/v1.0/help.png)

### 06. Custom 404 Page

![404 Page](screenshots/v1.0/404.png)

</details>

## 🎓 Academic Information

| Information | Details |
|---|---|
| University | American International University-Bangladesh |
| Department | Computer Science and Engineering |
| Major | Software Engineering |
| Course | Advanced Programming in Web Technologies |
| Term | Final Term |
| Lab | Practical Next.js Lab Series |
| Developer | Mishal |
| Student ID | 24-55979-1 |

[GitHub profile](https://github.com/mishalweb)
