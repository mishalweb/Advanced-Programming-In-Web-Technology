import ProductCard from "@/custom_components/ProductCard"
import { products } from "@/data/products"

export default function Products() {
    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold text-slate-800 mb-2">
                Product Inventory
            </h1>

            <p className="text-slate-500 mb-8">
                Browse and manage your product inventory.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {
                    products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))
                }

            </div>

        </main>
    )
}