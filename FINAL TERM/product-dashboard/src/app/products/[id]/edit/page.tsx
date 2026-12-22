"use client"

import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState, Suspense } from "react"
import axios from "axios"
import ProductForm from "@/custom_components/ProductForm"
import type {
    Product,
    ProductFormData,
    ProductResponse
} from "@/types/product"

export default function EditProduct() {

    return (
        <Suspense fallback={
            <p className="text-center py-16">
                Loading...
            </p>
        }>
            <EditProductContent />
        </Suspense>
    )
}

function EditProductContent() {

    const { id } = useParams<{ id: string }>()

    return <EditProductView key={id} id={id} />
}

function EditProductView({ id }: { id: string }) {

    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    // Load Existing Product

    useEffect(() => {

        const controller = new AbortController()

        async function loadProduct() {

            try {

                const response = await axios.get<ProductResponse>(
                    `${process.env.NEXT_PUBLIC_API_URL}/products/${encodeURIComponent(id)}`,
                    {
                        signal: controller.signal
                    }
                )

                setProduct(response.data.data)

            } catch (error) {

                if (axios.isCancel(error)) {
                    return
                }

                if (axios.isAxiosError(error)) {

                    const message = error.response?.data?.message

                    setError(
                        Array.isArray(message)
                            ? message.join(", ")
                            : message || "Unable to connect to the server."
                    )

                } else {
                    setError("Something went wrong.")
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false)
                }

            }
        }

        loadProduct()

        return () => {
            controller.abort()
        }

    }, [id])

    // Update Complete Product

    async function updateProduct(data: ProductFormData) {

        if (!product) {
            return
        }

        const updatedData: ProductFormData = {
            name: data.name,
            description: data.description ?? "",
            price: data.price,
            stock: data.stock ?? product.stock,
            category: data.category,
            isActive: data.isActive ?? product.isActive
        }

        await axios.put<ProductResponse>(
            `${process.env.NEXT_PUBLIC_API_URL}/products/${product.id}`,
            updatedData
        )

        router.push(`/products/${product.id}`)
    }

    // Loading State

    if (loading) {

        return (
            <main className="max-w-3xl mx-auto px-6 py-16">

                <p className="text-center text-xl font-semibold text-[#1e3a5f]">
                    Loading product information...
                </p>

            </main>
        )
    }

    // Error State

    if (error || !product) {

        return (
            <main className="max-w-3xl mx-auto px-6 py-16">

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 text-center p-10">

                    <h1 className="text-3xl font-bold text-[#1e3a5f] mb-4">
                        Product Unavailable
                    </h1>

                    <p className="text-red-600 mb-6">
                        {error || "Product not found."}
                    </p>

                    <Link
                        href="/products"
                        className="inline-block bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-900 transition"
                    >
                        ← Back to Products
                    </Link>

                </div>

            </main>
        )
    }

    return (
        <main className="max-w-3xl mx-auto px-6 py-10">

            {/* Back Button */}

            <Link
                href={`/products/${product.id}`}
                className="inline-block text-[#1e3a5f] font-semibold hover:text-blue-600 mb-6"
            >
                ← Back to Product Details
            </Link>

            {/* Page Header */}

            <section className="bg-[#1e3a5f] text-white rounded-2xl p-8 md:p-10 mb-8">

                <p className="text-blue-200 text-sm font-semibold mb-3">
                    INVENTORY MANAGEMENT
                </p>

                <h1 className="text-3xl font-bold mb-3">
                    Edit Product
                </h1>

                <p className="text-slate-200 mb-5">
                    Update the information of your existing product.
                </p>

                <div className="flex flex-wrap items-center gap-3">

                    <span className="bg-white text-[#1e3a5f] text-sm font-semibold px-4 py-2 rounded-full">
                        Product ID: #{product.id}
                    </span>

                    <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full">
                        {product.name}
                    </span>

                </div>

            </section>

            {/* Reusable Product Form */}

            <ProductForm
                initialProduct={product}
                onSubmit={updateProduct}
                buttonText="Save Changes"
            />

        </main>
    )
}