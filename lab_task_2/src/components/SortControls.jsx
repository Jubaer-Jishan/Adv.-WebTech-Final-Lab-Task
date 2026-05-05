import PropTypes from 'prop-types'
import './SortControls.css'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
]

function SortControls({ sortOption, setSortOption }) {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      {SORT_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`sort-button${sortOption === option.value ? ' active' : ''}`}
          onClick={() => setSortOption(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

SortControls.propTypes = {
  sortOption: PropTypes.string.isRequired,
  setSortOption: PropTypes.func.isRequired,
}

export default SortControls
