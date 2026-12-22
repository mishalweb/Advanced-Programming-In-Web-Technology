"use client"

import { useParams } from "next/navigation"
import { useEffect, useState, Suspense } from "react"
import axios from "axios"
import Link from "next/link"
import ProductCard from "@/custom_components/ProductCard"
import type { Product, ProductListResponse } from "@/types/product"

export default function CategoryPage() {

    return (
        <Suspense fallback={<p>Loading...</p>}>
            <CategoryProducts />
        </Suspense>
    )
}

function CategoryProducts() {

    const { category } = useParams<{ category: string }>()

    let categoryName = category

    try {
        categoryName = decodeURIComponent(category)
    } catch {
        categoryName = category
    }

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")

    useEffect(() => {

        const controller = new AbortController()

        async function loadCategoryProducts() {

            setLoading(true)
            setError("")

            try {

                const response = await axios.get<ProductListResponse>(
                    `${process.env.NEXT_PUBLIC_API_URL}/products/category/${encodeURIComponent(categoryName)}`,
                    {
                        signal: controller.signal
                    }
                )

                setProducts(response.data.data)

            } catch (error) {

                if (axios.isCancel(error)) {
                    return
                }

                if (axios.isAxiosError(error)) {

                    setError(
                        error.response?.data?.message ||
                        "Unable to load category products."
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

        loadCategoryProducts()

        return () => controller.abort()

    }, [categoryName])

    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            {/* Back Button */}

            <Link
                href="/products"
                className="inline-block text-[#1e3a5f] font-semibold hover:text-blue-600 mb-6"
            >
                ← Back to Products
            </Link>

            {/* Category Header */}

            <div className="bg-[#1e3a5f] rounded-2xl p-8 md:p-10 mb-8">

                <p className="text-blue-200 text-sm font-semibold mb-3">
                    PRODUCT CATEGORY
                </p>

                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {categoryName}
                </h1>

                <p className="text-slate-300">
                    Explore all products available in the {categoryName} category.
                </p>

            </div>

            {/* Product Count */}

            {
                !loading && !error && (

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-bold text-slate-800">
                            Available Products
                        </h2>

                        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                            {products.length} Products Found
                        </span>

                    </div>

                )
            }

            {/* Loading State */}

            {
                loading && (

                    <div className="text-center py-16">

                        <p className="text-xl font-semibold text-[#1e3a5f]">
                            Loading...
                        </p>

                    </div>

                )
            }

            {/* Error State */}

            {
                error && (

                    <div className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl text-center">
                        {error}
                    </div>

                )
            }

            {/* Empty State */}

            {
                !loading && !error && products.length === 0 && (

                    <div className="bg-white border border-slate-200 shadow-sm rounded-2xl text-center p-12">

                        <h2 className="text-xl font-bold text-slate-700 mb-3">
                            No products found
                        </h2>

                        <p className="text-slate-500 mb-6">
                            There are no products in this category.
                        </p>

                        <Link
                            href="/products"
                            className="inline-block bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                        >
                            Browse All Products
                        </Link>

                    </div>

                )
            }

            {/* Product Grid */}

            {
                !loading && !error && products.length > 0 && (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {
                            products.map((product) => (

                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />

                            ))
                        }

                    </div>

                )
            }

        </main>
    )
}