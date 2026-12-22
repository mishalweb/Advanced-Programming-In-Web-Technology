import { Suspense } from "react"
import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/custom_components/Navbar"

export const metadata: Metadata = {
    title: "StockFlow | Product Inventory",
    description: "A product inventory management dashboard built with Next.js."
}

export default function RootLayout({ children }: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>

               <Suspense fallback={
    <div className="h-19 bg-[#1e3a5f]" />
}>
    <Navbar />
</Suspense>

                {children}

            </body>
        </html>
    )
}