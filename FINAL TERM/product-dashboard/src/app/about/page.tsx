import Image from "next/image"
import Link from "next/link"

export default function About() {

    const technologies = [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "CSS Modules",
        "App Router",
        "Axios",
        "NestJS",
        "TypeORM",
        "PostgreSQL"
    ]

    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            {/* Page Heading */}

            <h1 className="text-3xl font-bold text-slate-800 mb-2">
                About StockFlow
            </h1>

            <p className="text-slate-500 mb-8">
                Learn more about the project and its developer.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Project Information */}

                <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-slate-200">

                    <h2 className="text-2xl font-bold text-[#1e3a5f] mb-5">
                        About the Project
                    </h2>

                    <p className="text-slate-600 leading-8 mb-5">
                        StockFlow helps you track the items in your inventory.
                        The dashboard shows how many products are active and
                        how many units you have across all categories.
                    </p>

                    <p className="text-slate-600 leading-8 mb-8">
                        This application was developed as part of
                        the Advanced Programming in Web Technologies
                        course at American International University-Bangladesh
                        (AIUB).
                    </p>

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-4">
                        Key Features
                    </h2>

                    <ul className="space-y-3 text-slate-600 mb-8">

                        <li>✓ Search by product name or browse by category.</li>
                        <li>✓ Add products and edit their details.</li>
                        <li>✓ Update prices and stock from the details page.</li>
                        <li>✓ Activate or deactivate products while keeping their records.</li>
                        <li>✓ Review the product name before confirming deletion.</li>

                    </ul>

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-4">
                        How StockFlow saves changes
                    </h2>

                    <p className="text-slate-600 leading-8 mb-8">
                        When you update a stock quantity, the Next.js dashboard
                        sends the change to the NestJS REST API through Axios.
                        The API validates the quantity and uses TypeORM to save
                        it in PostgreSQL. The dashboard then displays the saved value.
                    </p>

                    <h2 className="text-xl font-bold text-[#1e3a5f] mb-4">
                        Technologies Used
                    </h2>

                    <div className="flex flex-wrap gap-3">

                        {
                            technologies.map((technology) => (

                                <span
                                    key={technology}
                                    className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold"
                                >
                                    {technology}
                                </span>

                            ))
                        }

                    </div>

                </div>

                {/* Developer Information */}

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

                    <div className="bg-[#1e3a5f] p-8 text-center">

                        {/* Developer Photo */}

                        <div className="flex justify-center mb-5">

                            <Image
                                src="/mishal.png"
                                alt="Mishal"
                                width={150}
                                height={150}
                                className="w-36 h-36 rounded-full object-cover object-center border-4 border-white shadow-xl hover:scale-105 transition-transform duration-300"
                            />

                        </div>

                        <h2 className="text-2xl font-bold text-white">
                            Mishal
                        </h2>

                        <p className="text-blue-200 mt-2">
                            Student Developer
                        </p>

                    </div>

                    <div className="p-6 space-y-5">

                        <div>
                            <p className="text-sm text-slate-500">
                                Student ID
                            </p>

                            <p className="font-semibold text-slate-800">
                                24-55979-1
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">
                                University
                            </p>

                            <p className="font-semibold text-slate-800">
                                American International University-Bangladesh
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">
                                Department
                            </p>

                            <p className="font-semibold text-slate-800">
                                Computer Science and Engineering
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">
                                Major
                            </p>

                            <p className="font-semibold text-slate-800">
                                Software Engineering
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-slate-500">
                                Course
                            </p>

                            <p className="font-semibold text-slate-800">
                                Advanced Programming in Web Technologies
                            </p>
                        </div>

                        <Link
                            href="https://github.com/mishalweb"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center bg-[#1e3a5f] text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                        >
                            GitHub Profile ↗
                        </Link>

                    </div>

                </div>

            </div>

        </main>
    )
}