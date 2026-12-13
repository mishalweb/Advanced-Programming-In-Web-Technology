import { useContext } from 'react'
import { StudentContext } from './StudentContext'
import './App.css'

export default function SortControls() {

    const context = useContext(StudentContext)

    if (!context) {
        throw new Error("StudentProvider is missing")
    }

    const { sortBy, setSortBy } = context

    return (

        <div className="sortControls">

            <button
                type="button"
                className={
                    sortBy === "default" ? "active" : ""
                }
                onClick={() => setSortBy("default")}
                aria-pressed={sortBy === "default"}
            >
                Default
            </button>

            <button
                type="button"
                className={
                    sortBy === "name" ? "active" : ""
                }
                onClick={() => setSortBy("name")}
                aria-pressed={sortBy === "name"}
            >
                Name (A-Z)
            </button>

            <button
                type="button"
                className={
                    sortBy === "gpa" ? "active" : ""
                }
                onClick={() => setSortBy("gpa")}
                aria-pressed={sortBy === "gpa"}
            >
                CGPA (High to Low)
            </button>

        </div>
    )
}