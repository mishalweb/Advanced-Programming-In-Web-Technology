import { useState } from "react"
import axios from "axios"
import type { Product } from "@/types/product"

type ProductDeleteProps = {
    product: Product,
    onDelete: (id: number, message: string) => void
}

type DeleteResponse = {
    message: string,
    id: number
}

export default function ProductDelete({
    product,
    onDelete
}: ProductDeleteProps) {

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    // Delete Product

    async function deleteProduct() {

        if (loading) {
            return
        }

        const confirmation = window.confirm(
            `Are you sure you want to delete "${product.name}"?\n\nThis action cannot be undone.`
        )

        if (!confirmation) {
            return
        }

        setError("")

        try {

            setLoading(true)

            const response = await axios.delete<DeleteResponse>(
                `${process.env.NEXT_PUBLIC_API_URL}/products/${product.id}`
            )

            onDelete(
                response.data.id,
                response.data.message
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

    return (
        <div className="w-full">

            {/* Delete Button */}

            <button
                type="button"
                onClick={deleteProduct}
                disabled={loading}
                aria-label={`Delete ${product.name}`}
                className="w-full bg-red-600 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-red-700 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? "Deleting..." : "Delete Product"}
            </button>

            {/* Error Message */}

            {
                error && (
                    <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mt-3 text-center"
                    >
                        {error}
                    </div>
                )
            }

        </div>
    )
}