import PropTypes from 'prop-types'
import './DashboardHeader.css'

function DashboardHeader({ title, tagline }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1 className="dashboard-title">{title}</h1>
        <p className="dashboard-tagline">{tagline}</p>
      </div>
      <nav className="dashboard-nav">
        <a href="#home">Home</a>
        <a href="#students">Students</a>
        <a href="#settings">Settings</a>
      </nav>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
}

export default DashboardHeader
