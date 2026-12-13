import { useContext } from 'react'
import PropTypes from 'prop-types'
import { StudentContext } from './StudentContext'
import type { Student } from './StudentContext'

import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

import nourin from './assets/students/nourin.webp'
import surovy from './assets/students/surovy.webp'
import maisha from './assets/students/maisha.jpg'
import mishal from './assets/students/mishal.jpg'

import './App.css'

const avatarImages: Record<string, string> = {
    nourin,
    surovy,
    maisha,
    mishal
}

export default function StudentCard({
    name,
    id,
    avatar,
    gpa,
    major,
    courses
}: Student) {

    const context = useContext(StudentContext)

    if (!context) {
        throw new Error("StudentProvider is missing")
    }

    const {
        favorites,
        toggleFavorite,
        removeStudent
    } = context

    const isFavorite = favorites.includes(id)

    const avatarImage = avatarImages[avatar]

    function handleRemove() {

        const confirmed = window.confirm(
            `Remove ${name} from the dashboard?`
        )

        if (confirmed) {
            removeStudent(id)
        }
    }

    return (

        <div className="studentCard">

            <button
                type="button"
                className={
                    isFavorite
                        ? "favoriteButton selected"
                        : "favoriteButton"
                }
                onClick={() => toggleFavorite(id)}
                aria-pressed={isFavorite}
                aria-label={
                    isFavorite
                        ? `Remove ${name} from favorites`
                        : `Add ${name} to favorites`
                }
            >
                {isFavorite ? "♥" : "♡"}
            </button>


            <div className="studentAvatar">

                {avatarImage ? (

                    <img
                        src={avatarImage}
                        alt={name}
                    />

                ) : (

                    <span>
                        {name.charAt(0).toUpperCase()}
                    </span>

                )}

            </div>


            <h2>{name}</h2>

            <p>Student ID: {id}</p>

            <p>Major: {major}</p>

            <StatBadge
                label="CGPA"
                value={gpa.toFixed(2)}
            />


            <h4>Enrolled Courses</h4>

            <div className="courseList">

                {courses.map((course, index) => (

                    <CourseTag
                        key={index}
                        courseName={course}
                        color="var(--course-background)"
                    />

                ))}

                {courses.length === 0 && (
                    <p>No courses enrolled</p>
                )}

            </div>


            <button
                type="button"
                className="removeButton"
                onClick={handleRemove}
            >
                Remove Student
            </button>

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