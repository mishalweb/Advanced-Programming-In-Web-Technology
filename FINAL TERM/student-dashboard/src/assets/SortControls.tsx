import PropTypes from 'prop-types'
import './App.css'

export type SortOption = "default" | "name" | "gpa"

interface SortControlsProps {
    sortBy: SortOption,
    onSort: (value: SortOption) => void
}

export default function SortControls({
    sortBy,
    onSort
}: SortControlsProps) {

    return (
        <div className="sortControls">

            <button
                type="button"
                className={
                    sortBy === "default" ? "active" : ""
                }
                onClick={() => onSort("default")}
            >
                Default
            </button>

            <button
                type="button"
                className={
                    sortBy === "name" ? "active" : ""
                }
                onClick={() => onSort("name")}
            >
                Name (A-Z)
            </button>

            <button
                type="button"
                className={
                    sortBy === "gpa" ? "active" : ""
                }
                onClick={() => onSort("gpa")}
            >
                CGPA (High to Low)
            </button>

        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.oneOf([
        "default",
        "name",
        "gpa"
    ]).isRequired,

    onSort: PropTypes.func.isRequired
}