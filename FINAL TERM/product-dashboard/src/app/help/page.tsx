import Link from "next/link"

export default function Help() {

    const faqs = [
        {
            id: 1,
            question: "What is StockFlow?",
            answer: "StockFlow is a product inventory management application that helps users monitor products, stock levels and product availability."
        },
        {
            id: 2,
            question: "How can I view all products?",
            answer: "Click Products in the navigation bar to browse all available products."
        },
        {
            id: 3,
            question: "How can I view product details?",
            answer: "Click the View Details button on any product card to see its complete information."
        },
        {
            id: 4,
            question: "What does Active mean?",
            answer: "An active product is currently enabled in the inventory system."
        },
        {
            id: 5,
            question: "What does Inactive mean?",
            answer: "An inactive product is currently disabled but remains stored in the inventory."
        },
        {
            id: 6,
            question: "How is total stock calculated?",
            answer: "Total stock is calculated by adding the stock quantities of all registered products."
        },
        {
            id: 7,
            question: "Can I add or edit products?",
            answer: "The current version supports viewing products. Product creation, editing and deletion are planned for the next version."
        },
        {
            id: 8,
            question: "Why am I seeing a 404 page?",
            answer: "A 404 page appears when the requested product or page does not exist."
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
                        Explore product information.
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

                                <span className="text-2xl text-blue-600 group-open:rotate-45 transition-transform">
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