"use client"

import { useState } from "react"
import Link from "next/link"
import type { Product } from "@/types/product"
import ProductToggle from "./ProductToggle"
import ProductDelete from "./ProductDelete"
import styles from "./ProductCard.module.css"

type ProductCardProps = {
    product: Product,
    onDelete?: (id: number, message: string) => void
}

export default function ProductCard({
    product,
    onDelete
}: ProductCardProps) {

    return (
        <ProductCardContent
            key={`${product.id}-${product.updatedAt}-${product.isActive}`}
            product={product}
            onDelete={onDelete}
        />
    )
}

function ProductCardContent({
    product: initialProduct,
    onDelete
}: ProductCardProps) {

    const [product, setProduct] = useState<Product>(initialProduct)

    // Update Product Status

    function handleUpdate(updatedProduct: Product) {
        setProduct(updatedProduct)
    }

    return (
        <div className={styles.card}>

            {/* Product Header */}

            <div className={styles.header}>

                <span className={styles.category}>
                    {product.category}
                </span>

                <span className={
                    product.isActive
                        ? styles.active
                        : styles.inactive
                }>
                    {product.isActive ? "Active" : "Inactive"}
                </span>

            </div>

            {/* Product Name */}

            <h2 className={styles.name}>
                {product.name}
            </h2>

            {/* Product Description */}

            <p className={styles.description}>
                {product.description || "No description"}
            </p>

            {/* Price and Stock */}

            <div className={styles.info}>

                <div>

                    <p className={styles.label}>
                        Price
                    </p>

                    <h3 className={styles.price}>
                        ${Number(product.price).toFixed(2)}
                    </h3>

                </div>

                <div>

                    <p className={styles.label}>
                        Stock
                    </p>

                    <h3 className={styles.stock}>
                        {product.stock} units
                    </h3>

                </div>

            </div>

            {/* Action Buttons */}

            <div className="flex flex-col gap-3">

                {/* View Details */}

                <Link
                    href={`/products/${product.id}`}
                    className={styles.button}
                >
                    View Details →
                </Link>

                {/* Toggle Product Status */}

                <ProductToggle
                    product={product}
                    onUpdate={handleUpdate}
                />

                {/* Delete Product */}

                {
                    onDelete && (
                        <ProductDelete
                            product={product}
                            onDelete={onDelete}
                        />
                    )
                }

            </div>

        </div>
    )
}