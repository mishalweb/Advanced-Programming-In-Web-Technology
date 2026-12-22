"use client"

import { useEffect, useState, useRef } from "react"
import axios from "axios"
import Link from "next/link"
import ProductCard from "@/custom_components/ProductCard"
import type { Product, ProductListResponse } from "@/types/product"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [allProducts, setAllProducts] = useState<Product[]>([])
    const [keyword, setKeyword] = useState<string>("")
    const [activeSearch, setActiveSearch] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")
    const [success, setSuccess] = useState<string>("")

    const request = useRef<AbortController | null>(null)

    // Dynamic Categories

    const categories = [
        ...new Set(
            allProducts.map((product) => product.category)
        )
    ]

    // Load Products

    async function loadProducts(search: string = "") {

        request.current?.abort()

        const controller = new AbortController()
        request.current = controller

        setLoading(true)
        setError("")
        setSuccess("")

        try {

            const url = search.trim()
                ? `${process.env.NEXT_PUBLIC_API_URL}/products/search`
                : `${process.env.NEXT_PUBLIC_API_URL}/products`

            const response = await axios.get<ProductListResponse>(
                url,
                {
                    params: search.trim()
                        ? { keyword: search.trim() }
                        : {},
                    signal: controller.signal
                }
            )

            const data = response.data.data

            setProducts(data)
            setActiveSearch(search.trim())

            if (!search.trim()) {
                setAllProducts(data)
            }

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

    // Load Products on Page Visit

    useEffect(() => {

        const timer = setTimeout(() => {
            loadProducts()
        }, 0)

        return () => {
            clearTimeout(timer)
            request.current?.abort()
        }

    }, [])

    // Search Products

    function handleSearch() {
        loadProducts(keyword)
    }

    // Reset Search

    function handleReset() {
        setKeyword("")
        loadProducts()
    }

    // Remove Deleted Product from State

    function handleDelete(id: number, message: string) {

        setProducts((previousProducts) =>
            previousProducts.filter(
                (product) => product.id !== id
            )
        )

        setAllProducts((previousProducts) =>
            previousProducts.filter(
                (product) => product.id !== id
            )
        )

        setSuccess(message)
    }

    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            {/* Page Heading */}

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800 mb-2">
                        Product Inventory
                    </h1>

                    <p className="text-slate-500">
                        Browse and manage your product inventory.
                    </p>

                </div>

                {/* Add Product Button */}

                <Link
                    href="/products/new"
                    className="inline-block bg-[#1e3a5f] text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-900 transition text-center"
                >
                    + Add Product
                </Link>

            </div>

            {/* Success Message */}

            {
                success && (

                    <div
                        role="status"
                        className="flex justify-between items-center gap-4 bg-green-50 border border-green-200 text-green-700 p-5 rounded-xl mb-6"
                    >

                        <p className="font-medium">
                            {success}
                        </p>

                        <button
                            type="button"
                            onClick={() => setSuccess("")}
                            aria-label="Dismiss notification"
                            className="text-green-700 text-xl font-bold hover:text-green-900 cursor-pointer"
                        >
                            ×
                        </button>

                    </div>

                )
            }

            {/* Search and Filter Section */}

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">

                {/* Search Bar */}

                <div className="flex flex-col md:flex-row gap-3 mb-6">

                    <input
                        type="search"
                        aria-label="Search products"
                        placeholder="Search products by name..."
                        value={keyword}
                        onChange={(event) =>
                            setKeyword(event.target.value)
                        }
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                handleSearch()
                            }
                        }}
                        className="flex-1 border border-slate-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />

                    <button
                        type="button"
                        onClick={handleSearch}
                        disabled={loading}
                        className="bg-[#1e3a5f] text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
                    >
                        Search
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                        disabled={loading}
                        className="bg-slate-100 text-slate-700 px-8 py-3 rounded-xl font-semibold hover:bg-slate-200 disabled:opacity-50 transition cursor-pointer"
                    >
                        Reset
                    </button>

                </div>

                {/* Category Filter */}

                <div className="border-t border-slate-200 pt-5">

                    <h2 className="text-sm font-semibold text-slate-500 mb-4">
                        Filter by Category
                    </h2>

                    <div className="flex flex-wrap gap-3">

                        <button
                            type="button"
                            onClick={handleReset}
                            className="bg-[#1e3a5f] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition cursor-pointer"
                        >
                            All Products
                        </button>

                        {
                            categories.map((category) => (

                                <Link
                                    key={category}
                                    href={`/products/category/${encodeURIComponent(category)}`}
                                    className="bg-blue-50 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-100 transition"
                                >
                                    {category}
                                </Link>

                            ))
                        }

                    </div>

                </div>

            </div>

            {/* Product Count */}

            {
                !loading && !error && (

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-bold text-slate-800">
                            Products
                        </h2>

                        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                            {products.length} {products.length === 1 ? "Product" : "Products"} Found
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

                    <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl text-center"
                    >
                        {error}
                    </div>

                )
            }

            {/* Empty State */}

            {
                !loading && !error && products.length === 0 && (

                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 text-center p-12">

                        <h2 className="text-xl font-bold text-slate-700 mb-3">
                            {activeSearch
                                ? "No products found"
                                : "No products yet"}
                        </h2>

                        <p className="text-slate-500 mb-5">

                            {
                                activeSearch
                                    ? "Try searching with another keyword."
                                    : "Your inventory is currently empty."
                            }

                        </p>

                        {
                            activeSearch ? (

                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition cursor-pointer"
                                >
                                    Show All Products
                                </button>

                            ) : (

                                <Link
                                    href="/products/new"
                                    className="inline-block bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                                >
                                    + Add Product
                                </Link>

                            )
                        }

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
                                    onDelete={handleDelete}
                                />

                            ))
                        }

                    </div>

                )
            }

        </main>
    )
}