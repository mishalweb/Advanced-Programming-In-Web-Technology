import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import StatBadge from './StatBadge'
import './App.css'

interface Student {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[]
}

const students: Student[] = [

    {
        name: "Mishal",
        id: "1001",
        avatar: "M",
        gpa: 3.85,
        major: "Software Engineering",
        courses: ["APWT", "NLP", "OS"]
    },

    {
        name: "Student Two",
        id: "1002",
        avatar: "S",
        gpa: 3.75,
        major: "Computer Science",
        courses: ["AI", "CN", "APWT"]
    },

    {
        name: "Student Three",
        id: "1003",
        avatar: "T",
        gpa: 3.90,
        major: "Software Engineering",
        courses: ["SRE", "SQAT", "APWT"]
    },

    {
        name: "Student Four",
        id: "1004",
        avatar: "F",
        gpa: 3.60,
        major: "Information Systems",
        courses: ["DBMS", "CN", "OS"]
    }

]

function App() {

    const averageGPA =
        students.reduce(
            (total, student) => total + student.gpa, 0
        ) / students.length

    const totalCourses =
        students.reduce(
            (total, student) => total + student.courses.length, 0
        )

    return (
        <>

            <DashboardHeader
                title="Student Dashboard"
                tagline="Manage student academic information"
            />

            <main className="dashboard" id="dashboard">

                <section
                    className="statistics"
                    id="statistics"
                >

                    <StatBadge
                        label="Total Students"
                        value={students.length}
                    />

                    <StatBadge
                        label="Average GPA"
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

                    <div className="studentGrid">

                        {students.map((student) => (

                            <StudentCard
                                key={student.id}
                                name={student.name}
                                id={student.id}
                                avatar={student.avatar}
                                gpa={student.gpa}
                                major={student.major}
                                courses={student.courses}
                            />

                        ))}

                    </div>

                </section>

            </main>

            <footer className="footer">
                Student Dashboard | APWT Lab 01
            </footer>

        </>
    )
}

export default App