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

                <Navbar />

                {children}

            </body>
        </html>
    )
}