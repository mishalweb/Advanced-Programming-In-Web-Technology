import { useContext, useEffect } from 'react'
import { StudentContext } from './StudentContext'

import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import StatBadge from './StatBadge'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import AddStudentForm from './AddStudentForm'

import './App.css'

function App() {

    const context = useContext(StudentContext)

    if (!context) {
        throw new Error("StudentProvider is missing")
    }

    return <Dashboard />
}

function Dashboard() {

    const {
        students,
        loading,
        query,
        setQuery,
        sortBy
    } = useContext(StudentContext)!


    // Live Search

    const searchQuery =
        query.trim().toLowerCase()

    const filteredStudents = students.filter(

        student =>

            student.name.toLowerCase()
                .includes(searchQuery)

            ||

            student.major.toLowerCase()
                .includes(searchQuery)
    )


    // Sort Students

    const displayedStudents = [...filteredStudents]

    if (sortBy === "name") {

        displayedStudents.sort(
            (a, b) => a.name.localeCompare(b.name)
        )

    }

    else if (sortBy === "gpa") {

        displayedStudents.sort(
            (a, b) => b.gpa - a.gpa
        )
    }


    // Dynamic Browser Title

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


    // Dashboard Statistics

    const averageGPA = students.length > 0

        ? students.reduce(
            (total, student) => total + student.gpa, 0
        ) / students.length

        : 0


    const totalCourses = students.reduce(

        (total, student) =>
            total + student.courses.length, 0

    )


    return (

        <>

            <DashboardHeader
                title="Student Dashboard"
                tagline="Manage student academic information"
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

                                <SearchBar />

                                <SortControls />

                            </div>


                            <p className="resultCount">

                                Showing {displayedStudents.length}
                                {" "}of {students.length} students

                            </p>


                            {displayedStudents.length === 0 ? (

                                <div className="emptyState">

                                    <h2>No students found</h2>

                                    <p>
                                        {students.length === 0
                                            ? "Register a student to get started."
                                            : "Try searching with another name or major."
                                        }
                                    </p>

                                    {query !== "" && (

                                        <button
                                            type="button"
                                            onClick={() => setQuery("")}
                                        >
                                            Clear Search
                                        </button>

                                    )}

                                </div>

                            ) : (

                                <div className="studentGrid">

                                    {displayedStudents.map(student => (

                                        <StudentCard
                                            key={student.id}
                                            {...student}
                                        />

                                    ))}

                                </div>

                            )}

                        </section>


                        <AddStudentForm />

                    </>

                )}

            </main>


            <footer className="footer">
                Student Dashboard | APWT Lab 03
            </footer>

        </>
    )
}

export default App