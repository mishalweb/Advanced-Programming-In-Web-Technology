import { useState } from "react"
import axios from "axios"
import type { Product, ProductResponse } from "@/types/product"

type ProductToggleProps = {
    product: Product,
    onUpdate: (product: Product) => void
}

export default function ProductToggle({
    product,
    onUpdate
}: ProductToggleProps) {

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // Toggle Product Status

    async function toggleStatus() {

        if (loading) {
            return
        }

        setError("")

        try {

            setLoading(true)

            const response = await axios.patch<ProductResponse>(
                `${process.env.NEXT_PUBLIC_API_URL}/products/${product.id}/toggle`
            )

            onUpdate(response.data.data)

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

    return (
        <div className="w-full">

            {/* Toggle Button */}

            <button
                type="button"
                onClick={toggleStatus}
                disabled={loading}
                aria-label={
                    `${product.isActive ? "Deactivate" : "Activate"} ${product.name}`
                }
                className={
                    product.isActive
                        ? "w-full bg-red-50 border border-red-200 text-red-700 py-3 px-5 rounded-xl font-semibold text-sm hover:bg-red-100 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        : "w-full bg-green-50 border border-green-200 text-green-700 py-3 px-5 rounded-xl font-semibold text-sm hover:bg-green-100 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                }
            >
                {
                    loading
                        ? "Updating..."
                        : product.isActive
                            ? "Deactivate"
                            : "Activate"
                }
            </button>

            {/* Error Message */}

            {
                error && (
                    <p
                        role="alert"
                        className="text-red-600 text-sm mt-3 text-center"
                    >
                        {error}
                    </p>
                )
            }

        </div>
    )
}