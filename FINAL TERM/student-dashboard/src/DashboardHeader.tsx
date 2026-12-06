import PropTypes from 'prop-types'
import './App.css'

interface DashboardHeaderProps {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({
    title,
    tagline,
    favoriteCount
}: DashboardHeaderProps) {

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

                <div className="favoriteCount">
                    ♥ {favoriteCount} Favorites
                </div>

            </nav>

        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired
}