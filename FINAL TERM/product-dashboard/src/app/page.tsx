import Link from "next/link"
import { products } from "@/data/products"

export default function Home() {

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

            <div className="bg-[#1e3a5f] rounded-2xl p-8 md:p-12 mb-8">

                <p className="text-blue-200 text-sm font-semibold mb-3">
                    INVENTORY MANAGEMENT
                </p>

                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Welcome to StockFlow
                </h1>

                <p className="text-slate-300 mb-7">
                    Track your products, monitor stock levels and
                    manage your inventory in one place.
                </p>

                <Link
                    href="/products"
                    className="inline-block bg-white text-[#1e3a5f] px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition"
                >
                    Explore Products →
                </Link>

            </div>

            {/* Statistics Section */}

            <h2 className="text-2xl font-bold text-slate-800 mb-5">
                Dashboard Overview
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 border-l-4 border-l-blue-500">

                    <p className="text-slate-500 font-medium">
                        Total Products
                    </p>

                    <h2 className="text-4xl font-bold text-blue-600 my-3">
                        {totalProducts}
                    </h2>

                    <p className="text-sm text-slate-500">
                        All registered products
                    </p>

                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 border-l-4 border-l-green-500">

                    <p className="text-slate-500 font-medium">
                        Active Products
                    </p>

                    <h2 className="text-4xl font-bold text-green-600 my-3">
                        {activeProducts}
                    </h2>

                    <p className="text-sm text-slate-500">
                        Currently active products
                    </p>

                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 border-l-4 border-l-purple-500">

                    <p className="text-slate-500 font-medium">
                        Total Stock
                    </p>

                    <h2 className="text-4xl font-bold text-purple-600 my-3">
                        {totalStock}
                    </h2>

                    <p className="text-sm text-slate-500">
                        Total units in inventory
                    </p>

                </div>

            </div>

            {/* Inventory Table */}

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                <div className="flex justify-between items-center p-6">

                    <h2 className="text-xl font-bold text-slate-800">
                        Inventory Overview
                    </h2>

                    <Link
                        href="/products"
                        className="text-blue-600 text-sm font-semibold hover:underline"
                    >
                        View All →
                    </Link>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-left whitespace-nowrap">

                        <thead className="bg-slate-100 text-slate-600 text-sm">

                            <tr>
                                <th className="px-6 py-4">Product Name</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Stock</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                products.map((product) => (

                                    <tr
                                        key={product.id}
                                        className="border-t border-slate-100 hover:bg-slate-50 transition"
                                    >

                                        <td className="px-6 py-4 font-semibold text-slate-800">
                                            {product.name}
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            {product.category}
                                        </td>

                                        <td className="px-6 py-4 font-medium">
                                            ${Number(product.price).toFixed(2)}
                                        </td>

                                        <td className="px-6 py-4">
                                            {product.stock} units
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className={
                                                product.isActive
                                                ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold"
                                                : "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold"
                                            }>
                                                {product.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>

                                        </td>

                                    </tr>
                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </main>
    )
}