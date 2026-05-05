import PropTypes from 'prop-types'
import './DashboardHeader.css'

function DashboardHeader({ title, tagline, favoriteCount }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1 className="dashboard-title">{title}</h1>
        <p className="dashboard-tagline">{tagline}</p>
      </div>
      <div className="dashboard-actions">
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
