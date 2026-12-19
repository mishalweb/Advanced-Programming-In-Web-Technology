# 📦 StockFlow — Product Inventory Management

![Version](https://img.shields.io/badge/Version-1.0-1e3a5f)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

A responsive product inventory management dashboard developed
using Next.js, React and TypeScript.

StockFlow provides a centralized dashboard for exploring products,
monitoring stock levels and tracking product availability.

---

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

---

## 🚀 Features

- Dynamic inventory statistics
- Reusable product cards
- Dynamic product details routing
- Product availability indicators
- Category badges
- Stock monitoring
- Responsive grid layout
- Active navigation highlighting
- Custom 404 page
- Interactive FAQ section
- Developer profile
- CSS Modules and global CSS variables

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface components |
| TypeScript | Type safety |
| Tailwind CSS | Responsive styling |
| CSS Modules | Component-specific styling |
| App Router | File-based routing |
| Turbopack | Development and build tooling |
| ESLint | Code quality |

---

## 📊 Inventory Overview

Version 1.0 uses local mock data.

| Metric | Value |
|---|---:|
| Total Products | 6 |
| Active Products | 5 |
| Inactive Products | 1 |
| Total Stock | 95 |
| Categories | 3 |

Dashboard statistics are calculated dynamically using
JavaScript array methods.

---

## 📸 Project Screenshots — v1.0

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

---

## 📁 Project Structure

```text
product-dashboard/
├── public/
│   └── mishal.png
├── screenshots/
│   └── v1.0/
│       ├── home.png
│       ├── products.png
│       ├── product-details.png
│       ├── about.png
│       ├── help.png
│       └── 404.png
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── help/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── custom_components/
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductCard.module.css
│   ├── data/
│   │   └── products.ts
│   └── types/
│       └── product.ts
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔗 Application Routes

| Route | Description |
|---|---|
| `/` | Home Dashboard |
| `/products` | Product Inventory |
| `/products/[id]` | Dynamic Product Details |
| `/about` | Project and Developer Information |
| `/help` | Help and FAQ |
| `/products/999` | Custom 404 Test |

---

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/mishalweb/Advanced-Programming-In-Web-Technologies.git
```

### 2. Navigate to the project

```bash
cd "Advanced-Programming-In-Web-Technologies/FINAL TERM/product-dashboard"
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Run ESLint

```bash
npm run lint
```

### 6. Create a production build

```bash
npm run build
```

### 7. Start the production server

```bash
npm start
```

---

## 📚 Lab Progress Tracker

| Lab | Topic | Status |
|---|---|---|
| Lab 01 | Components and Routing | ✅ Implemented |
| Lab 02 | API Integration with Axios | ⏳ Planned |
| Lab 03 | Tailwind CSS and Dark Mode | ⏳ Planned |
| Lab 04 | CSR, SSR and SSG | ⏳ Planned |

---

## 🏷️ Version History

| Version | Description | Status |
|---|---|---|
| v1.0 | Components, routing and inventory dashboard | ✅ Implemented |
| v2.0 | NestJS backend and Axios integration | Planned |
| v3.0 | Responsive UI enhancements and dark mode | Planned |
| v4.0 | CSR, SSR and SSG implementation | Planned |

---

## 🧠 Concepts Practised

- React Components and Props
- TypeScript Types
- Next.js App Router
- Dynamic Routing
- Server and Client Components
- Promise and Async/Await
- Array Mapping, Filtering and Reduction
- Static Generation with generateStaticParams
- Conditional Rendering
- Error Handling with notFound()
- CSS Modules
- Responsive Web Design

---

## 👨‍💻 Developer

**Mishal**

BSc in Computer Science and Engineering  
Major in Software Engineering  
American International University-Bangladesh

[![GitHub](https://img.shields.io/badge/GitHub-mishalweb-181717?logo=github)](https://github.com/mishalweb)

---

Developed for academic purposes as part of the
Advanced Programming in Web Technologies course.
