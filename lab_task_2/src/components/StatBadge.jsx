import PropTypes from 'prop-types'
import './StatBadge.css'

function StatBadge({ label, value }) {
  return (
    <span className="stat-badge">
      <span className="stat-label">{label}:</span>
      <span className="stat-value">{value}</span>
    </span>
  )
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
}

export default StatBadge
