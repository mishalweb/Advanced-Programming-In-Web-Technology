"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState, Suspense } from "react"
import axios from "axios"
import PriceStockForm from "@/custom_components/PriceStockForm"
import ProductToggle from "@/custom_components/ProductToggle"
import type { Product, ProductResponse } from "@/types/product"

export default function ProductDetails() {

    return (
        <Suspense fallback={
            <p className="text-center py-16">
                Loading...
            </p>
        }>
            <ProductDetailsContent />
        </Suspense>
    )
}

function ProductDetailsContent() {

    const { id } = useParams<{ id: string }>()

    return <ProductDetailsView key={id} id={id} />
}

function ProductDetailsView({ id }: { id: string }) {

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")

    // Load Product Details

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

    // Update Product State

    function handleUpdate(updatedProduct: Product) {
        setProduct(updatedProduct)
    }

    // Loading State

    if (loading) {

        return (
            <main className="max-w-5xl mx-auto px-6 py-16">

                <p className="text-center text-xl font-semibold text-[#1e3a5f]">
                    Loading product details...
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
        <main className="max-w-5xl mx-auto px-6 py-10">

            {/* Navigation and Edit Button */}

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                <Link
                    href="/products"
                    className="text-[#1e3a5f] font-semibold hover:text-blue-600 transition"
                >
                    ← Back to Products
                </Link>

                <Link
                    href={`/products/${product.id}/edit`}
                    className="bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-900 transition"
                >
                    Edit Product
                </Link>

            </div>

            {/* Product Details Card */}

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                {/* Product Header */}

                <div className="bg-[#1e3a5f] p-8 md:p-10">

                    <div className="flex flex-wrap justify-between items-center gap-4 mb-5">

                        <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                            {product.category}
                        </span>

                        <span className={
                            product.isActive
                                ? "bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold"
                                : "bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold"
                        }>
                            {product.isActive ? "Active" : "Inactive"}
                        </span>

                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        {product.name}
                    </h1>

                    <p className="text-blue-200">
                        Product ID: #{product.id}
                    </p>

                </div>

                {/* Product Information */}

                <div className="p-8 md:p-10">

                    {/* Product Description */}

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-3">
                        Product Description
                    </h2>

                    <p className="text-slate-600 leading-7 mb-8">
                        {product.description || "No description"}
                    </p>

                    {/* Price and Stock */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                        {/* Product Price */}

                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">

                            <p className="text-blue-600 font-medium mb-3">
                                Product Price
                            </p>

                            <h2 className="text-3xl font-bold text-[#1e3a5f]">
                                ${Number(product.price).toFixed(2)}
                            </h2>

                        </div>

                        {/* Available Stock */}

                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">

                            <p className="text-slate-600 font-medium mb-3">
                                Available Stock
                            </p>

                            <h2 className="text-3xl font-bold text-[#1e3a5f]">
                                {product.stock} Units
                            </h2>

                        </div>

                    </div>

                    {/* Product Status Management */}

                    <section className="border border-slate-200 rounded-2xl p-6 mb-8">

                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">

                            <div>

                                <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">
                                    Product Status
                                </h2>

                                <p className="text-slate-500">

                                    Currently marked as{" "}

                                    <span className={
                                        product.isActive
                                            ? "text-green-600 font-semibold"
                                            : "text-red-600 font-semibold"
                                    }>
                                        {product.isActive
                                            ? "Active"
                                            : "Inactive"}
                                    </span>

                                </p>

                            </div>

                            <div className="w-full md:w-44">

                                <ProductToggle
                                    product={product}
                                    onUpdate={handleUpdate}
                                />

                            </div>

                        </div>

                    </section>

                    {/* Quick Update Form */}

                    <PriceStockForm
                        product={product}
                        onUpdate={handleUpdate}
                    />

                    {/* Additional Information */}

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-5">
                        Additional Information
                    </h2>

                    <div className="border border-slate-200 rounded-xl overflow-hidden">

                        {/* Product ID */}

                        <div className="flex flex-wrap justify-between gap-2 p-5 border-b border-slate-200">

                            <span className="text-slate-500">
                                Product ID
                            </span>

                            <span className="font-semibold">
                                #{product.id}
                            </span>

                        </div>

                        {/* Category */}

                        <div className="flex flex-wrap justify-between gap-2 p-5 border-b border-slate-200">

                            <span className="text-slate-500">
                                Category
                            </span>

                            <span className="font-semibold">
                                {product.category}
                            </span>

                        </div>

                        {/* Status */}

                        <div className="flex flex-wrap justify-between gap-2 p-5 border-b border-slate-200">

                            <span className="text-slate-500">
                                Status
                            </span>

                            <span className={
                                product.isActive
                                    ? "text-green-600 font-semibold"
                                    : "text-red-600 font-semibold"
                            }>
                                {product.isActive ? "Active" : "Inactive"}
                            </span>

                        </div>

                        {/* Created At */}

                        <div className="flex flex-wrap justify-between gap-2 p-5 border-b border-slate-200">

                            <span className="text-slate-500">
                                Created At
                            </span>

                            <span className="font-semibold">
                                {new Date(product.createdAt).toLocaleString("en-GB", {
                                    timeZone: "Asia/Dhaka"
                                })}
                            </span>

                        </div>

                        {/* Updated At */}

                        <div className="flex flex-wrap justify-between gap-2 p-5">

                            <span className="text-slate-500">
                                Updated At
                            </span>

                            <span className="font-semibold">
                                {new Date(product.updatedAt).toLocaleString("en-GB", {
                                    timeZone: "Asia/Dhaka"
                                })}
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </main>
    )
}