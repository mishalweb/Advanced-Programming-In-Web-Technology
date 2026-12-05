import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import './App.css'

interface StudentCardProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[]
}

export default function StudentCard({
    name,
    id,
    avatar,
    gpa,
    major,
    courses
}: StudentCardProps) {

    return (
        <div className="studentCard">

            <div className="studentAvatar">
                {avatar}
            </div>

            <h2>{name}</h2>

            <p>Student ID: {id}</p>

            <p>Major: {major}</p>

            <StatBadge
                label="GPA"
                value={gpa.toFixed(2)}
            />

            <h4>Enrolled Courses</h4>

            <div className="courseList">

                {courses.map((course, index) => (
                    <CourseTag
                        key={index}
                        courseName={course}
                        color="#e0e7ff"
                    />
                ))}

            </div>

        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(
        PropTypes.string.isRequired
    ).isRequired
}