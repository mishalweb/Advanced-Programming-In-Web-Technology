import { useState, useEffect } from 'react'

import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import StatBadge from './StatBadge'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import type { SortOption } from './SortControls'

import nourin from './assets/students/nourin.webp'
import surovy from './assets/students/surovy.webp'
import maisha from './assets/students/maisha.jpg'
import mishal from './assets/students/mishal.jpg'

import './App.css'

interface Student {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[]
}

const studentData: Student[] = [

    {
        name: "Arnisha Ahmed Nourin",
        id: "23-52532-2",
        avatar: nourin,
        gpa: 3.90,
        major: "Software Engineering",
        courses: [
            "APWT", "CVPR", "SQAT", "BC", "EE"
        ]
    },

    {
        name: "Israt Jahan Surovy",
        id: "23-54972-3",
        avatar: surovy,
        gpa: 3.87,
        major: "Software Engineering",
        courses: [
            "APWT", "COA", "NLP", "OS", "SADP"
        ]
    },

    {
        name: "Maisha Mahjabin",
        id: "23-54978-3",
        avatar: maisha,
        gpa: 3.77,
        major: "Software Engineering",
        courses: [
            "APWT", "COA", "NLP", "OS", "SQAT"
        ]
    },

    {
        name: "Mishal",
        id: "24-55979-2",
        avatar: mishal,
        gpa: 3.63,
        major: "Software Engineering",
        courses: [
            "APWT", "Chemistry", "CN", "NLP", "OS"
        ]
    }

]

function App() {

    // Task 01: Student and loading state

    const [students, setStudents] =
        useState<Student[]>([])

    const [loading, setLoading] =
        useState(true)


    // Task 02: Search state

    const [query, setQuery] =
        useState("")


    // Task 03: Favorite state

    const [favorites, setFavorites] =
        useState<string[]>([])


    // Task 05: Sorting state

    const [sortBy, setSortBy] =
        useState<SortOption>("default")


    // Task 01: Simulated API fetch

    useEffect(() => {

        const timer = setTimeout(() => {

            setStudents(studentData)
            setLoading(false)

        }, 1500)

        return () => clearTimeout(timer)

    }, [])


    // Task 02: Live Search

    const searchQuery =
        query.trim().toLowerCase()

    const filteredStudents =
        students.filter((student) =>

            student.name.toLowerCase()
                .includes(searchQuery)

            ||

            student.major.toLowerCase()
                .includes(searchQuery)

        )


    // Task 05: Sorting

    const displayedStudents =
        [...filteredStudents]

    if (sortBy === "name") {

        displayedStudents.sort(
            (a, b) =>
                a.name.localeCompare(b.name)
        )

    }

    else if (sortBy === "gpa") {

        displayedStudents.sort(
            (a, b) => b.gpa - a.gpa
        )

    }


    // Task 04: Dynamic document title

    useEffect(() => {

        if (loading) {

            document.title = "Dashboard — Loading..."

        }

        else {

            document.title =
                `Dashboard — ${displayedStudents.length} ${
                    displayedStudents.length === 1
                    ? "Student"
                    : "Students"
                }`

        }

    }, [displayedStudents.length, loading])


    // Task 03: State lifting

    function handleFavoriteChange(
        id: string,
        favorite: boolean
    ) {

        setFavorites((previousFavorites) => {

            if (favorite) {

                if (previousFavorites.includes(id)) {
                    return previousFavorites
                }

                return [
                    ...previousFavorites,
                    id
                ]

            }

            return previousFavorites.filter(
                (studentId) => studentId !== id
            )

        })
    }


    // Dashboard statistics

    const averageGPA =
        students.length > 0

        ? students.reduce(
            (total, student) =>
                total + student.gpa, 0
        ) / students.length

        : 0


    const totalCourses =
        students.reduce(
            (total, student) =>
                total + student.courses.length, 0
        )


    return (
        <>

            <DashboardHeader
                title="Student Dashboard"
                tagline="Manage student academic information"
                favoriteCount={favorites.length}
            />

            <main
                className="dashboard"
                id="dashboard"
            >

                {loading ? (

                    <div
                        className="loadingContainer"
                        role="status"
                    >

                        <div className="spinner"></div>

                        <h2>Loading students...</h2>

                        <p>Please wait while we load the data.</p>

                    </div>

                ) : (

                    <>

                        <section
                            className="statistics"
                            id="statistics"
                        >

                            <StatBadge
                                label="Total Students"
                                value={students.length}
                            />

                            <StatBadge
                                label="Average CGPA"
                                value={averageGPA.toFixed(2)}
                            />

                            <StatBadge
                                label="Course Enrollments"
                                value={totalCourses}
                            />

                        </section>


                        <section id="students">

                            <h2 className="sectionTitle">
                                Student Directory
                            </h2>


                            <div className="dashboardControls">

                                <SearchBar
                                    query={query}
                                    onSearch={setQuery}
                                />

                                <SortControls
                                    sortBy={sortBy}
                                    onSort={setSortBy}
                                />

                            </div>


                            <p className="resultCount">

                                Showing {displayedStudents.length}
                                {" "}of {students.length} students

                            </p>


                            {displayedStudents.length === 0 ? (

                                <div className="emptyState">

                                    <h2>No students found</h2>

                                    <p>
                                        Try searching with another
                                        name or major.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => setQuery("")}
                                    >
                                        Clear Search
                                    </button>

                                </div>

                            ) : (

                                <div className="studentGrid">

                                    {displayedStudents.map(
                                        (student) => (

                                            <StudentCard
                                                key={student.id}
                                                name={student.name}
                                                id={student.id}
                                                avatar={student.avatar}
                                                gpa={student.gpa}
                                                major={student.major}
                                                courses={student.courses}

                                                isFavorite={
                                                    favorites.includes(
                                                        student.id
                                                    )
                                                }

                                                onFavoriteChange={
                                                    handleFavoriteChange
                                                }
                                            />

                                        )
                                    )}

                                </div>

                            )}

                        </section>

                    </>

                )}

            </main>

            <footer className="footer">
                Student Dashboard | APWT Lab 02
            </footer>

        </>
    )
}

export default App