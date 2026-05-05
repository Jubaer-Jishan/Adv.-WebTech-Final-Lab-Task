import PropTypes from 'prop-types'
import './CourseTag.css'

function CourseTag({ courseName, color }) {
  const badgeStyle = {
    backgroundColor: color,
  }

  return (
    <span className="course-tag" style={badgeStyle}>
      {courseName}
    </span>
  )
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
}

export default CourseTag
