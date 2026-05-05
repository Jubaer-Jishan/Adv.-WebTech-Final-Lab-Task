import PropTypes from 'prop-types'
import './SearchBar.css'

function SearchBar({ query, setQuery }) {
  const handleChange = (event) => {
    setQuery(event.target.value)
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name or major"
        value={query}
        onChange={handleChange}
        aria-label="Search by name or major"
      />
    </div>
  )
}

SearchBar.propTypes = {
  query: PropTypes.string.isRequired,
  setQuery: PropTypes.func.isRequired,
}

export default SearchBar
