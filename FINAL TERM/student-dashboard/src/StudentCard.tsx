import { useState } from 'react'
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
    courses: string[],
    isFavorite: boolean,
    onFavoriteChange: (
        id: string,
        favorite: boolean
    ) => void
}

export default function StudentCard({
    name,
    id,
    avatar,
    gpa,
    major,
    courses,
    isFavorite,
    onFavoriteChange
}: StudentCardProps) {

    const [favorite, setFavorite] =
        useState(isFavorite)

    function toggleFavorite() {

        const newFavorite = !favorite

        setFavorite(newFavorite)

        onFavoriteChange(id, newFavorite)
    }

    return (
        <div className="studentCard">

            <button
                type="button"
                className={
                    favorite
                    ? "favoriteButton selected"
                    : "favoriteButton"
                }
                onClick={toggleFavorite}
                aria-pressed={favorite}
                aria-label={
                    favorite
                    ? `Remove ${name} from favorites`
                    : `Add ${name} to favorites`
                }
                title={
                    favorite
                    ? "Remove from favorites"
                    : "Add to favorites"
                }
            >
                {favorite ? "♥" : "♡"}
            </button>

            <div className="studentAvatar">
                <img src={avatar} alt={name} />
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
    ).isRequired,

    isFavorite: PropTypes.bool.isRequired,

    onFavoriteChange: PropTypes.func.isRequired
}