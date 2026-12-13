import { useContext } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import { StudentContext } from './StudentContext'
import './App.css'

interface DashboardHeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({
    title,
    tagline
}: DashboardHeaderProps) {

    const themeContext = useContext(ThemeContext)

    const studentContext = useContext(StudentContext)

    if (!themeContext || !studentContext) {
        throw new Error("Context provider is missing")
    }

    const { theme, toggleTheme } = themeContext

    const { favorites } = studentContext

    return (

        <header className="dashboardHeader">

            <div>
                <h1>{title}</h1>
                <p>{tagline}</p>
            </div>

            <nav>

                <a href="#dashboard">
                    Dashboard
                </a>

                <a href="#students">
                    Students
                </a>

                <a href="#statistics">
                    Statistics
                </a>

                <a href="#addStudent">
                    Add Student
                </a>

                <div className="favoriteCount">
                    ♥ {favorites.length} Favorites
                </div>

                <button
                    type="button"
                    className="themeButton"
                    onClick={toggleTheme}
                    aria-pressed={theme === "dark"}
                >
                    {theme === "light"
                        ? "☾ Dark Mode"
                        : "☀ Light Mode"
                    }
                </button>

            </nav>

        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}