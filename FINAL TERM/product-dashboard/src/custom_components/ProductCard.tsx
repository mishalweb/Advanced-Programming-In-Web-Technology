import Link from "next/link"
import type { Product } from "@/types/product"
import styles from "./ProductCard.module.css"

export default function ProductCard({ product }: {
    product: Product
}) {
    return (
        <div className={styles.card}>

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

            <h2 className={styles.name}>
                {product.name}
            </h2>

            <p className={styles.description}>
                {product.description ?? "No description"}
            </p>

            <div className={styles.info}>
                <div>
                    <p className={styles.label}>Price</p>
                    <h3 className={styles.price}>
                        ${Number(product.price).toFixed(2)}
                    </h3>
                </div>

                <div>
                    <p className={styles.label}>Stock</p>
                    <h3 className={styles.stock}>
                        {product.stock} units
                    </h3>
                </div>
            </div>

            <Link
                href={`/products/${product.id}`}
                className={styles.button}
            >
                View Details →
            </Link>

        </div>
    )
}