import { useContext } from 'react'
import { StudentContext } from '../context/StudentContext.jsx'
import './SortControls.css'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'gpa', label: 'GPA (high to low)' },
]

function SortControls() {
  const { sortOption, setSortOption } = useContext(StudentContext)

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

export default SortControls
