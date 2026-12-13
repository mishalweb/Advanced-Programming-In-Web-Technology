import { useContext } from 'react'
import { StudentContext } from './StudentContext'
import './App.css'

export default function SearchBar() {

    const context = useContext(StudentContext)

    if (!context) {
        throw new Error("StudentProvider is missing")
    }

    const { query, setQuery } = context

    return (

        <div className="searchBar">

            <input
                type="search"
                aria-label="Search students"
                placeholder="Search by name or major..."
                value={query}
                onChange={(event) =>
                    setQuery(event.target.value)
                }
            />

        </div>
    )
}