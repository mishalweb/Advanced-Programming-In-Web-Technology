import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/data/products"

export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id.toString()
    }))
}

export default async function ProductDetails({ params }: {
    params: Promise<{
        id: string
    }>
}) {

    const { id } = await params

    const product = products.find(
        (product) => product.id === Number(id)
    )

    if (!product) {
        notFound()
    }

    return (
        <main className="max-w-5xl mx-auto px-6 py-10">

            {/* Back Button */}

            <Link
                href="/products"
                className="inline-block text-[#1e3a5f] font-semibold hover:text-blue-600 mb-6"
            >
                ← Back to Products
            </Link>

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

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-3">
                        Product Description
                    </h2>

                    <p className="text-slate-600 leading-7 mb-8">
                        {product.description ?? "No description"}
                    </p>

                    {/* Price and Stock */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">

                            <p className="text-blue-600 font-medium mb-3">
                                Product Price
                            </p>

                            <h2 className="text-3xl font-bold text-[#1e3a5f]">
                                ${Number(product.price).toFixed(2)}
                            </h2>

                        </div>

                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">

                            <p className="text-slate-600 font-medium mb-3">
                                Available Stock
                            </p>

                            <h2 className="text-3xl font-bold text-[#1e3a5f]">
                                {product.stock} Units
                            </h2>

                        </div>

                    </div>

                    {/* Additional Information */}

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-5">
                        Additional Information
                    </h2>

                    <div className="border border-slate-200 rounded-xl overflow-hidden">

                        <div className="flex flex-wrap justify-between gap-2 p-5 border-b border-slate-200">

                            <span className="text-slate-500">
                                Product ID
                            </span>

                            <span className="font-semibold">
                                #{product.id}
                            </span>

                        </div>

                        <div className="flex flex-wrap justify-between gap-2 p-5 border-b border-slate-200">

                            <span className="text-slate-500">
                                Category
                            </span>

                            <span className="font-semibold">
                                {product.category}
                            </span>

                        </div>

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