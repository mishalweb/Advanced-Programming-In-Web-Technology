"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {

    const pathname = usePathname()

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" }
    ]

    return (
        <nav className="bg-[#1e3a5f] shadow-md">

            <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap justify-between items-center gap-4">

                <Link
                    href="/"
                    className="text-2xl font-bold text-white"
                >
                    Stock<span className="text-blue-300">Flow</span>
                </Link>

                <div className="flex flex-wrap gap-2">

                    {
                        links.map((link) => (

                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    pathname === link.href ||
                                    pathname.startsWith(link.href + "/")
                                        ? "bg-white text-[#1e3a5f]"
                                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                {link.name}
                            </Link>

                        ))
                    }

                </div>

            </div>

        </nav>
    )
}