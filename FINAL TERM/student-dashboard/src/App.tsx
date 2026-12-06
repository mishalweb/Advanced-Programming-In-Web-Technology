import nourin from './assets/students/nourin.webp'
import surovy from './assets/students/surovy.webp'
import maisha from './assets/students/maisha.jpg'
import mishal from './assets/students/mishal.jpg'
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
        name: "Arnisha Ahmed Nourin",
        id: "23-52532-2",
        avatar: nourin,
        gpa: 3.90,
        major: "Software Engineering",
        courses: ["APWT", "CVPR", "SQAT", "BC", "EE"]
    },

    {
        name: "Israt Jahan Surovy",
        id: "23-54972-3",
        avatar: surovy,
        gpa: 3.87,
        major: "Software Engineering",
        courses: ["APWT", "COA", "NLP", "OS", "SADP"]
    },

    {
        name: "Maisha Mahjabin",
        id: "23-54978-3",
        avatar: maisha,
        gpa: 3.77,
        major: "Software Engineering",
        courses: ["APWT", "COA", "NLP", "OS", "SQAT"]
    },

    {
        name: "Mishal",
        id: "24-55979-1",
        avatar: mishal,
        gpa: 3.63,
        major: "Software Engineering",
        courses: ["APWT", "Chemistry", "CN", "NLP", "OS"]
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