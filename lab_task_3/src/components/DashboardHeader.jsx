import { useContext } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from '../context/ThemeContext.jsx'
import './DashboardHeader.css'

function DashboardHeader({ title, tagline, favoriteCount }) {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const nextThemeLabel = theme === 'light' ? 'Dark' : 'Light'

  return (
    <header className="dashboard-header">
      <div>
        <h1 className="dashboard-title">{title}</h1>
        <p className="dashboard-tagline">{tagline}</p>
      </div>
      <div className="dashboard-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          Theme: {nextThemeLabel}
        </button>
        <p className="favorite-count">Favorites: {favoriteCount}</p>
        <nav className="dashboard-nav">
          <a href="#home">Home</a>
          <a href="#students">Students</a>
          <a href="#settings">Settings</a>
        </nav>
      </div>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
}

export default DashboardHeader
