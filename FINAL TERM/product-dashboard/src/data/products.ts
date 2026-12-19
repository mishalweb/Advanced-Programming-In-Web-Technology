import type { Product } from "@/types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        description: "Apple smartphone with A17 Pro chip and titanium design.",
        price: 1099.99,
        stock: 25,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01T10:00:00Z",
        updatedAt: "2026-12-10T12:00:00Z"
    },
    {
        id: 2,
        name: "MacBook Air M3",
        description: "Lightweight laptop with Apple M3 chip.",
        price: 1299.99,
        stock: 15,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-02T10:00:00Z",
        updatedAt: "2026-12-11T12:00:00Z"
    },
    {
        id: 3,
        name: "Logitech MX Master 3S",
        description: "Wireless mouse with advanced precision tracking.",
        price: 99.99,
        stock: 8,
        category: "Accessories",
        isActive: true,
        createdAt: "2026-12-03T10:00:00Z",
        updatedAt: "2026-12-12T12:00:00Z"
    },
    {
        id: 4,
        name: "Sony WH-1000XM5",
        description: "Wireless noise cancelling headphones.",
        price: 349.99,
        stock: 12,
        category: "Accessories",
        isActive: true,
        createdAt: "2026-12-04T10:00:00Z",
        updatedAt: "2026-12-13T12:00:00Z"
    },
    {
        id: 5,
        name: "Nike Air Max",
        description: "Comfortable sneakers for everyday use.",
        price: 149.99,
        stock: 0,
        category: "Footwear",
        isActive: false,
        createdAt: "2026-12-05T10:00:00Z",
        updatedAt: "2026-12-14T12:00:00Z"
    },
    {
        id: 6,
        name: "Adidas Ultraboost",
        description: null,
        price: 189.99,
        stock: 35,
        category: "Footwear",
        isActive: true,
        createdAt: "2026-12-06T10:00:00Z",
        updatedAt: "2026-12-15T12:00:00Z"
    }
]