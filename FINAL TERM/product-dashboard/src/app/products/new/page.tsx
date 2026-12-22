"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import ProductForm from "@/custom_components/ProductForm"
import type { ProductFormData, ProductResponse } from "@/types/product"

export default function AddProduct() {

    const router = useRouter()

    // Create Product

    async function createProduct(data: ProductFormData) {

        await axios.post<ProductResponse>(
            `${process.env.NEXT_PUBLIC_API_URL}/products`,
            data
        )

        router.push("/products")
    }

    return (
        <main className="max-w-3xl mx-auto px-6 py-10">

            {/* Back Button */}

            <Link
                href="/products"
                className="inline-block text-[#1e3a5f] font-semibold hover:text-blue-600 mb-6"
            >
                ← Back to Products
            </Link>

            {/* Page Header */}

            <section className="bg-[#1e3a5f] text-white rounded-2xl p-8 md:p-10 mb-8">

                <p className="text-blue-200 text-sm font-semibold mb-3">
                    INVENTORY MANAGEMENT
                </p>

                <h1 className="text-3xl font-bold mb-3">
                    Add New Product
                </h1>

                <p className="text-slate-200">
                    Enter product information to add a new item
                    to your inventory.
                </p>

            </section>

            {/* Reusable Product Form */}

            <ProductForm
                onSubmit={createProduct}
                buttonText="Add Product"
            />

        </main>
    )
}