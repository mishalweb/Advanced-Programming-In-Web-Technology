import { createContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'

type Theme = "light" | "dark"

interface ThemeContextType {
    theme: Theme,
    toggleTheme: () => void
}

interface ThemeProviderProps {
    children: ReactNode
}

export const ThemeContext =
    createContext<ThemeContextType | null>(null)

export function ThemeProvider({
    children
}: ThemeProviderProps) {

    const [theme, setTheme] =
        useState<Theme>("light")

    function toggleTheme() {

        setTheme((previousTheme) =>
            previousTheme === "light"
                ? "dark"
                : "light"
        )
    }

    useEffect(() => {

        document.documentElement.setAttribute(
            "data-theme", theme
        )

    }, [theme])

    return (
        <ThemeContext.Provider
            value={{ theme, toggleTheme }}
        >
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired
}