import Link from "next/link"

export default function NotFound() {

    return (
        <main className="min-h-[80vh] flex items-center justify-center px-6 py-12">

            <div className="max-w-2xl w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-10 md:p-16 text-center">

                {/* Error Code */}

                <h1 className="text-8xl md:text-9xl font-extrabold text-[#1e3a5f]">
                    404
                </h1>

                {/* Error Badge */}

                <div className="mt-5 mb-6">

                    <span className="bg-red-100 text-red-700 px-5 py-2 rounded-full text-sm font-semibold">
                        Page Not Found
                    </span>

                </div>

                {/* Error Message */}

                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                    Oops! Something is missing.
                </h2>

                <p className="text-slate-500 leading-7 mb-8">
                    The page or product you are looking for
                    could not be found. It may have been removed
                    or the requested URL may be incorrect.
                </p>

                {/* Navigation Buttons */}

                <div className="flex flex-col sm:flex-row justify-center gap-4">

                    <Link
                        href="/"
                        className="bg-[#1e3a5f] text-white px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                    >
                        ← Back to Home
                    </Link>

                    <Link
                        href="/products"
                        className="border-2 border-[#1e3a5f] text-[#1e3a5f] px-7 py-3 rounded-xl font-semibold hover:bg-[#1e3a5f] hover:text-white transition"
                    >
                        Browse Products
                    </Link>

                </div>

                {/* Branding */}

                <div className="mt-10 pt-6 border-t border-slate-200">

                    <p className="text-sm text-slate-400">
                        StockFlow — Product Inventory Management
                    </p>

                </div>

            </div>

        </main>
    )
}