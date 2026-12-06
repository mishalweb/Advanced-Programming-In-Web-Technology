import PropTypes from 'prop-types'
import './App.css'

interface SearchBarProps {
    query: string,
    onSearch: (value: string) => void
}

export default function SearchBar({
    query,
    onSearch
}: SearchBarProps) {

    return (
        <div className="searchBar">

            <input
                type="search"
                aria-label="Search students"
                placeholder="Search by name or major..."
                value={query}
                onChange={(event) =>
                    onSearch(event.target.value)
                }
            />

        </div>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onSearch: PropTypes.func.isRequired
}