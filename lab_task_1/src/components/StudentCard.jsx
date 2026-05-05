import PropTypes from 'prop-types'
import CourseTag from './CourseTag.jsx'
import StatBadge from './StatBadge.jsx'
import './StudentCard.css'

function StudentCard({ name, id, avatar, gpa, major, courses }) {
  return (
    <article className="student-card">
      <img className="student-avatar" src={avatar} alt={`${name} avatar`} />
      <div className="student-body">
        <div className="student-header">
          <div>
            <h3 className="student-name">{name}</h3>
            <p className="student-meta">Major: {major}</p>
          </div>
          <div className="student-badges">
            <StatBadge label="GPA" value={gpa} />
            <StatBadge label="ID" value={id} />
          </div>
        </div>
        <div className="student-courses">
          {courses.map((course) => (
            <CourseTag key={course} courseName={course} color="#2563eb" />
          ))}
        </div>
      </div>
    </article>
  )
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default StudentCard
