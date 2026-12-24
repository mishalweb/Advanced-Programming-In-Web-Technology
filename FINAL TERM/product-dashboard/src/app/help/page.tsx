import Link from "next/link"

export default function Help() {

    const faqs = [
        {
            id: 1,
            question: "How do I find a product?",
            answer: "Open Products, enter part of the name and select Search. For example, searching for “phone” finds “iPhone 15 Pro”. Select Reset to see all products again."
        },
        {
            id: 2,
            question: "How do I browse a category?",
            answer: "On Products, choose a category such as Electronics. The category page lists all products in that category, even if you searched for a name first. Select Back to Products to return."
        },
        {
            id: 3,
            question: "How do I add a product?",
            answer: "Select + Add Product on the Products page. Enter a name, a price greater than zero and a category. If you enter stock, use a whole number of zero or more. Select Add Product to save."
        },
        {
            id: 4,
            question: "How do I edit an existing product?",
            answer: "Select View Details on the product card, then Edit Product. Review the prefilled fields, make your changes and select Save Changes."
        },
        {
            id: 5,
            question: "Can I update just the price or stock?",
            answer: "Open View Details and scroll to Quick Update. Change the price, stock quantity or both, then select Update Product. Reset discards unsaved changes."
        },
        {
            id: 6,
            question: "What happens when I deactivate a product?",
            answer: "Deactivate marks the product as inactive and keeps its record and stock quantity. Select Activate to enable it again. An active product can still have zero units in stock."
        },
        {
            id: 7,
            question: "How do I delete a product?",
            answer: "On the Products page, select Delete Product and check the name in the confirmation dialog. Cancel keeps the product. OK permanently deletes it. To keep the record for later, use Deactivate."
        },
        {
            id: 8,
            question: "How is total stock calculated?",
            answer: "The dashboard adds the stock quantities of all products, including inactive ones. For example, 12 units of one product and 8 of another add up to 20 units."
        },
        {
            id: 9,
            question: "Why do I see Product Unavailable or a 404 page?",
            answer: "If Product Unavailable says the ID was not found, return to Products and check the current list. A Page Not Found screen means the URL does not match a page. Use Back to Home or Browse Products."
        },
        {
            id: 10,
            question: "What if StockFlow cannot connect to the server?",
            answer: "Refresh the page. If you run StockFlow locally, check that PostgreSQL and the NestJS API are running and that the dashboard uses the correct API address."
        }
    ]

    return (
        <main className="max-w-5xl mx-auto px-6 py-10">

            {/* Help Header */}

            <div className="bg-[#1e3a5f] rounded-2xl p-10 text-center mb-10">

                <p className="text-blue-200 text-sm font-semibold mb-3">
                    STOCKFLOW SUPPORT
                </p>

                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    How can we help you?
                </h1>

                <p className="text-slate-300">
                    Find answers to frequently asked questions
                    about StockFlow.
                </p>

            </div>

            {/* Quick Navigation */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">

                <Link
                    href="/"
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition"
                >
                    <h2 className="text-lg font-bold text-[#1e3a5f] mb-2">
                        Dashboard →
                    </h2>

                    <p className="text-sm text-slate-500">
                        View inventory statistics.
                    </p>
                </Link>

                <Link
                    href="/products"
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition"
                >
                    <h2 className="text-lg font-bold text-[#1e3a5f] mb-2">
                        Products →
                    </h2>

                    <p className="text-sm text-slate-500">
                        Search, add or edit products.
                    </p>
                </Link>

                <Link
                    href="/about"
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-400 transition"
                >
                    <h2 className="text-lg font-bold text-[#1e3a5f] mb-2">
                        About →
                    </h2>

                    <p className="text-sm text-slate-500">
                        Learn about the developer.
                    </p>
                </Link>

            </div>

            {/* FAQ Section */}

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Frequently Asked Questions
            </h2>

            <div className="space-y-4">

                {
                    faqs.map((faq) => (

                        <details
                            key={faq.id}
                            className="group bg-white rounded-xl border border-slate-200 shadow-sm open:border-blue-400 transition"
                        >

                            <summary className="flex justify-between items-center gap-4 cursor-pointer p-6 font-semibold text-[#1e3a5f] list-none hover:text-blue-600">

                                {faq.question}

                                <span aria-hidden="true" className="text-2xl text-blue-600 group-open:rotate-45 transition-transform">
                                    +
                                </span>

                            </summary>

                            <p className="px-6 pb-6 text-slate-600 leading-7">
                                {faq.answer}
                            </p>

                        </details>

                    ))
                }

            </div>

            {/* Developer Section */}

            <div className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-8 text-center">

                <h2 className="text-xl font-bold text-[#1e3a5f] mb-3">
                    Need More Information?
                </h2>

                <p className="text-slate-600 mb-5">
                    Learn more about the project and its developer.
                </p>

                <Link
                    href="/about"
                    className="inline-block bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                    View Developer Profile →
                </Link>

            </div>

        </main>
    )
}