import { useState } from "react"
import type { FormEvent } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product, ProductFormData } from "@/types/product"

type ProductFormProps = {
    initialProduct?: Product,
    onSubmit: (data: ProductFormData) => Promise<void>,
    buttonText: string
}

export default function ProductForm({
    initialProduct,
    onSubmit,
    buttonText
}: ProductFormProps) {

    const [formData, setFormData] = useState({
        name: initialProduct?.name ?? "",
        description: initialProduct?.description ?? "",
        price: initialProduct?.price.toString() ?? "",
        stock: initialProduct?.stock.toString() ?? "",
        category: initialProduct?.category ?? "",
        isActive: initialProduct?.isActive ?? true
    })

    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    // Form Validation

    function Validate() {

        if (!formData.name.trim()) {
            setError("Product name is required.")
            return false
        }

        if (!formData.category.trim()) {
            setError("Category is required.")
            return false
        }

        if (
            !formData.price ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            setError("Price must be greater than zero.")
            return false
        }

        if (
            formData.stock !== "" &&
            (
                Number(formData.stock) < 0 ||
                !Number.isInteger(Number(formData.stock))
            )
        ) {
            setError("Stock must be a non-negative integer.")
            return false
        }

        return true
    }

    // Handle Form Submission

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault()

        if (loading) {
            return
        }

        setError("")

        if (!Validate()) {
            return
        }

        const productData: ProductFormData = {
            name: formData.name.trim(),
            description: formData.description.trim() || undefined,
            price: Number(formData.price),
            stock: formData.stock === ""
                ? undefined
                : Number(formData.stock),
            category: formData.category.trim(),
            isActive: formData.isActive
        }

        try {

            setLoading(true)

            await onSubmit(productData)

        } catch (error) {

            if (axios.isAxiosError(error)) {

                const message = error.response?.data?.message

                if (Array.isArray(message)) {
                    setError(message.join(", "))
                } else {
                    setError(
                        message || "Unable to connect to the server."
                    )
                }

            } else {
                setError("Something went wrong.")
            }

        } finally {

            setLoading(false)

        }
    }

    const inputStyle =
        "w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"

    const labelStyle =
        "block text-sm font-semibold text-slate-700 mb-2"

    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-10"
        >

            {/* Form Heading */}

            <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">
                Product Information
            </h2>

            <p className="text-sm text-slate-500 mb-7">
                Fields marked with * are required.
            </p>

            {/* Error Message */}

            {
                error && (
                    <div
                        role="alert"
                        className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 mb-6"
                    >
                        {error}
                    </div>
                )
            }

            {/* Product Name */}

            <div className="mb-6">

                <label htmlFor="name" className={labelStyle}>
                    Product Name *
                </label>

                <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({
                        ...formData,
                        name: e.target.value
                    })}
                    placeholder="Enter product name"
                    className={inputStyle}
                    required
                />

            </div>

            {/* Description */}

            <div className="mb-6">

                <label htmlFor="description" className={labelStyle}>
                    Description
                </label>

                <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({
                        ...formData,
                        description: e.target.value
                    })}
                    placeholder="Enter product description"
                    rows={4}
                    className={inputStyle}
                />

            </div>

            {/* Price and Stock */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                <div>

                    <label htmlFor="price" className={labelStyle}>
                        Price ($) *
                    </label>

                    <input
                        id="price"
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({
                            ...formData,
                            price: e.target.value
                        })}
                        placeholder="Enter price"
                        min="0.01"
                        step="0.01"
                        className={inputStyle}
                        required
                    />

                </div>

                <div>

                    <label htmlFor="stock" className={labelStyle}>
                        Stock Quantity
                    </label>

                    <input
                        id="stock"
                        type="number"
                        value={formData.stock}
                        onChange={(e) => setFormData({
                            ...formData,
                            stock: e.target.value
                        })}
                        placeholder="Enter stock quantity"
                        min="0"
                        step="1"
                        className={inputStyle}
                    />

                </div>

            </div>

            {/* Category */}

            <div className="mb-6">

                <label htmlFor="category" className={labelStyle}>
                    Category *
                </label>

                <input
                    id="category"
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({
                        ...formData,
                        category: e.target.value
                    })}
                    placeholder="Enter product category"
                    className={inputStyle}
                    required
                />

            </div>

            {/* Product Status */}

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-8">

                <label className="flex items-center gap-3 cursor-pointer">

                    <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) => setFormData({
                            ...formData,
                            isActive: e.target.checked
                        })}
                        className="w-5 h-5 accent-[#1e3a5f]"
                    />

                    <span className="font-semibold text-slate-700">
                        Active Product
                    </span>

                </label>

                <p className="text-sm text-slate-500 mt-2">
                    Uncheck to mark this product as inactive.
                </p>

            </div>

            {/* Action Buttons */}

            <div className="flex flex-col sm:flex-row gap-4">

                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-[#1e3a5f] text-white font-semibold py-3 rounded-xl hover:bg-blue-900 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {loading ? "Saving..." : buttonText}
                </button>

                <Link
                    href="/products"
                    className="flex-1 bg-slate-100 text-slate-700 text-center font-semibold py-3 rounded-xl hover:bg-slate-200 transition"
                >
                    Cancel
                </Link>

            </div>

        </form>
    )
}