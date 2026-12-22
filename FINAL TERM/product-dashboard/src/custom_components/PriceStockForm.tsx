import { useState } from "react"
import type { FormEvent } from "react"
import axios from "axios"
import type { Product, ProductResponse } from "@/types/product"

type PriceStockFormProps = {
    product: Product,
    onUpdate: (product: Product) => void
}

type PriceStockData = {
    price?: number,
    stock?: number
}

export default function PriceStockForm({
    product,
    onUpdate
}: PriceStockFormProps) {

    const [formData, setFormData] = useState({
        price: product.price.toString(),
        stock: product.stock.toString()
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    // Form Validation

    function Validate() {

        if (
            !formData.price ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            setError("Price must be greater than zero.")
            return false
        }

        if (
            formData.stock === "" ||
            Number(formData.stock) < 0 ||
            !Number.isInteger(Number(formData.stock))
        ) {
            setError("Stock must be a non-negative integer.")
            return false
        }

        return true
    }

    // Update Price and Stock

    async function updateProduct(e: FormEvent<HTMLFormElement>) {

        e.preventDefault()

        if (loading) {
            return
        }

        setError("")
        setSuccess("")

        if (!Validate()) {
            return
        }

        const updateData: PriceStockData = {}

        if (Number(formData.price) !== Number(product.price)) {
            updateData.price = Number(formData.price)
        }

        if (Number(formData.stock) !== product.stock) {
            updateData.stock = Number(formData.stock)
        }

        if (Object.keys(updateData).length === 0) {
            setError("No changes detected.")
            return
        }

        try {

            setLoading(true)

            const response = await axios.patch<ProductResponse>(
                `${process.env.NEXT_PUBLIC_API_URL}/products/${product.id}`,
                updateData
            )

            const updatedProduct = response.data.data

            onUpdate(updatedProduct)

            setFormData({
                price: updatedProduct.price.toString(),
                stock: updatedProduct.stock.toString()
            })

            setSuccess(
                response.data.message ||
                "Product updated successfully."
            )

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

    // Reset Form

    function handleReset() {

        setFormData({
            price: product.price.toString(),
            stock: product.stock.toString()
        })

        setError("")
        setSuccess("")
    }

    const inputStyle =
        "w-full bg-white border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"

    const labelStyle =
        "block text-sm font-semibold text-slate-700 mb-2"

    return (
        <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 mb-8">

            {/* Section Heading */}

            <h2 className="text-xl font-bold text-[#1e3a5f] mb-2">
                Quick Update
            </h2>

            <p className="text-slate-500 mb-6">
                Update product price and available stock.
            </p>

            {/* Success Message */}

            {
                success && (
                    <div
                        role="status"
                        className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-5"
                    >
                        {success}
                    </div>
                )
            }

            {/* Error Message */}

            {
                error && (
                    <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5"
                    >
                        {error}
                    </div>
                )
            }

            {/* Update Form */}

            <form noValidate onSubmit={updateProduct}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                    {/* Product Price */}

                    <div>

                        <label
                            htmlFor="price"
                            className={labelStyle}
                        >
                            Product Price ($)
                        </label>

                        <input
                            id="price"
                            type="number"
                            value={formData.price}
                            onChange={(e) => {

                                setFormData({
                                    ...formData,
                                    price: e.target.value
                                })

                                setError("")
                                setSuccess("")
                            }}
                            min="0.01"
                            step="0.01"
                            disabled={loading}
                            className={inputStyle}
                            required
                        />

                    </div>

                    {/* Product Stock */}

                    <div>

                        <label
                            htmlFor="stock"
                            className={labelStyle}
                        >
                            Stock Quantity
                        </label>

                        <input
                            id="stock"
                            type="number"
                            value={formData.stock}
                            onChange={(e) => {

                                setFormData({
                                    ...formData,
                                    stock: e.target.value
                                })

                                setError("")
                                setSuccess("")
                            }}
                            min="0"
                            step="1"
                            disabled={loading}
                            className={inputStyle}
                            required
                        />

                    </div>

                </div>

                {/* Action Buttons */}

                <div className="flex flex-col sm:flex-row gap-4">

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#1e3a5f] text-white px-7 py-3 rounded-xl font-semibold hover:bg-blue-900 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Updating..." : "Update Product"}
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                        disabled={loading}
                        className="bg-white border border-slate-300 text-slate-700 px-7 py-3 rounded-xl font-semibold hover:bg-slate-100 transition cursor-pointer disabled:opacity-50"
                    >
                        Reset
                    </button>

                </div>

            </form>

        </section>
    )
}