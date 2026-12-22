"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductListResponse } from "@/types/product"

export default function Home() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")

    useEffect(() => {

        const controller = new AbortController()

        async function loadProducts() {

            try {

                const response = await axios.get<ProductListResponse>(
                    `${process.env.NEXT_PUBLIC_API_URL}/products`,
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
                        "Unable to connect to the server."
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

        loadProducts()

        return () => {
            controller.abort()
        }

    }, [])

    // Dashboard Statistics

    const totalProducts = products.length

    const activeProducts = products.filter(
        (product) => product.isActive
    ).length

    const totalStock = products.reduce(
        (total, product) => total + product.stock, 0
    )

    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            {/* Welcome Section */}

            <section className="bg-[#1e3a5f] text-white rounded-2xl p-8 md:p-12 mb-8">

                <p className="text-blue-200 text-sm font-semibold mb-3">
                    INVENTORY MANAGEMENT
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Welcome to StockFlow
                </h1>

                <p className="text-slate-200 mb-7">
                    Track your products, monitor stock levels and
                    manage your inventory in one place.
                </p>

                <Link
                    href="/products"
                    className="inline-block bg-white text-[#1e3a5f] px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition"
                >
                    Explore Products →
                </Link>

            </section>

            {/* Dashboard Overview */}

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Dashboard Overview
            </h2>

            {/* Loading State */}

            {
                loading && (
                    <div className="text-center py-16">
                        <p className="text-xl font-semibold text-[#1e3a5f]">
                            Loading dashboard...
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

            {
                !loading && !error && (
                    <>

                        {/* Statistics Cards */}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                            {/* Total Products */}

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-blue-500">

                                <p className="text-slate-500 mb-3">
                                    Total Products
                                </p>

                                <h2 className="text-4xl font-bold text-blue-600 mb-3">
                                    {totalProducts}
                                </h2>

                                <p className="text-sm text-slate-500">
                                    All registered products
                                </p>

                            </div>

                            {/* Active Products */}

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-green-500">

                                <p className="text-slate-500 mb-3">
                                    Active Products
                                </p>

                                <h2 className="text-4xl font-bold text-green-600 mb-3">
                                    {activeProducts}
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Currently active products
                                </p>

                            </div>

                            {/* Total Stock */}

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-l-4 border-l-purple-500">

                                <p className="text-slate-500 mb-3">
                                    Total Stock
                                </p>

                                <h2 className="text-4xl font-bold text-purple-600 mb-3">
                                    {totalStock}
                                </h2>

                                <p className="text-sm text-slate-500">
                                    Total units in inventory
                                </p>

                            </div>

                        </div>

                        {/* Inventory Overview */}

                        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                            <div className="flex flex-wrap justify-between items-center gap-3 p-6 border-b border-slate-200">

                                <h2 className="text-xl font-bold text-slate-800">
                                    Inventory Overview
                                </h2>

                                <Link
                                    href="/products"
                                    className="text-blue-600 font-semibold hover:underline"
                                >
                                    View All Products →
                                </Link>

                            </div>

                            {/* Empty State */}

                            {
                                products.length === 0 && (
                                    <div className="text-center p-12">

                                        <h2 className="text-xl font-bold text-slate-700">
                                            No products yet
                                        </h2>

                                        <p className="text-slate-500 mt-2">
                                            Your inventory is currently empty.
                                        </p>

                                    </div>
                                )
                            }

                            {/* Product Table */}

                            {
                                products.length > 0 && (

                                    <div className="overflow-x-auto">

                                        <table className="w-full text-left whitespace-nowrap">

                                            <thead className="bg-slate-50 text-slate-600">

                                                <tr>

                                                    <th className="px-6 py-4">
                                                        Product Name
                                                    </th>

                                                    <th className="px-6 py-4">
                                                        Category
                                                    </th>

                                                    <th className="px-6 py-4">
                                                        Price
                                                    </th>

                                                    <th className="px-6 py-4">
                                                        Stock
                                                    </th>

                                                    <th className="px-6 py-4">
                                                        Status
                                                    </th>

                                                </tr>

                                            </thead>

                                            <tbody>

                                                {
                                                    products.map((product) => (

                                                        <tr
                                                            key={product.id}
                                                            className="border-t border-slate-100 hover:bg-slate-50 transition"
                                                        >

                                                            <td className="px-6 py-5">

                                                                <Link
                                                                    href={`/products/${product.id}`}
                                                                    className="font-semibold text-[#1e3a5f] hover:text-blue-600"
                                                                >
                                                                    {product.name}
                                                                </Link>

                                                            </td>

                                                            <td className="px-6 py-5 text-slate-600">
                                                                {product.category}
                                                            </td>

                                                            <td className="px-6 py-5 font-semibold text-slate-700">
                                                                ${Number(product.price).toFixed(2)}
                                                            </td>

                                                            <td className="px-6 py-5 text-slate-600">
                                                                {product.stock}
                                                            </td>

                                                            <td className="px-6 py-5">

                                                                <span className={
                                                                    product.isActive
                                                                    ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold"
                                                                    : "bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold"
                                                                }>

                                                                    {
                                                                        product.isActive
                                                                        ? "Active"
                                                                        : "Inactive"
                                                                    }

                                                                </span>

                                                            </td>

                                                        </tr>

                                                    ))
                                                }

                                            </tbody>

                                        </table>

                                    </div>

                                )
                            }

                        </section>

                    </>
                )
            }

        </main>
    )
}