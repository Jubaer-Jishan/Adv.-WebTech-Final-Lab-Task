import { useContext } from 'react'
import { StudentContext } from '../context/StudentContext.jsx'
import './SearchBar.css'

function SearchBar() {
  const { query, setQuery } = useContext(StudentContext)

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

export default SearchBar
