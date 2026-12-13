import { createContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'

export interface Student {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[]
}

export type SortOption = "default" | "name" | "gpa"

interface StudentContextType {
    students: Student[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sortBy: SortOption,
    setSortBy: (value: SortOption) => void,
    favorites: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (student: Student) => void,
    removeStudent: (id: string) => void
}

interface StudentProviderProps {
    children: ReactNode
}

export const StudentContext =
    createContext<StudentContextType | null>(null)

const STORAGE_KEY = "apwt-student-dashboard-v3"

const studentData: Student[] = [

    {
        name: "Arnisha Ahmed Nourin",
        id: "23-52532-2",
        avatar: "nourin",
        gpa: 3.90,
        major: "CSE",
        courses: ["APWT", "CVPR", "SQAT", "BC", "EE"]
    },

    {
        name: "Israt Jahan Surovy",
        id: "23-54972-3",
        avatar: "surovy",
        gpa: 3.87,
        major: "CSE",
        courses: ["APWT", "COA", "NLP", "OS", "SADP"]
    },

    {
        name: "Maisha Mahjabin",
        id: "23-54978-3",
        avatar: "maisha",
        gpa: 3.77,
        major: "CSE",
        courses: ["APWT", "COA", "NLP", "OS", "SQAT"]
    },

    {
        name: "Mishal",
        id: "24-55979-2",
        avatar: "mishal",
        gpa: 3.63,
        major: "Software Engineering",
        courses: ["APWT", "Chemistry", "CN", "NLP", "OS"]
    }

]

function isStudent(value: unknown): value is Student {

    if (typeof value !== "object" || value === null) {
        return false
    }

    const student = value as Student

    return (
        typeof student.name === "string" &&
        typeof student.id === "string" &&
        typeof student.avatar === "string" &&
        typeof student.gpa === "number" &&
        Number.isFinite(student.gpa) &&
        student.gpa >= 0 &&
        student.gpa <= 4 &&
        typeof student.major === "string" &&
        Array.isArray(student.courses) &&
        student.courses.every(
            course => typeof course === "string"
        )
    )
}

export function StudentProvider({
    children
}: StudentProviderProps) {

    const [students, setStudents] =
        useState<Student[]>([])

    const [loading, setLoading] =
        useState(true)

    const [query, setQuery] =
        useState("")

    const [sortBy, setSortBy] =
        useState<SortOption>("default")

    const [favorites, setFavorites] =
        useState<string[]>([])


    // Load students from localStorage
    // Retain Lab 02 simulated API fetch

    useEffect(() => {

        const timer = setTimeout(() => {

            let initialStudents = studentData

            try {

                const savedStudents =
                    localStorage.getItem(STORAGE_KEY)

                if (savedStudents !== null) {

                    const parsed = JSON.parse(savedStudents)

                    if (
                        Array.isArray(parsed) &&
                        parsed.every(isStudent)
                    ) {
                        initialStudents = parsed
                    }
                }

            } catch (error) {

                console.error(
                    "Unable to load students:",
                    error
                )
            }

            setStudents(initialStudents)
            setLoading(false)

        }, 1500)

        return () => clearTimeout(timer)

    }, [])


    // Save students whenever data changes

    useEffect(() => {

        if (!loading) {

            try {

                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(students)
                )

            } catch (error) {

                console.error(
                    "Unable to save students:",
                    error
                )
            }
        }

    }, [students, loading])


    // Toggle Favorite

    function toggleFavorite(id: string) {

        setFavorites(previousFavorites =>

            previousFavorites.includes(id)

                ? previousFavorites.filter(
                    studentId => studentId !== id
                )

                : [...previousFavorites, id]
        )
    }


    // Add Student

    function addStudent(student: Student) {

        setStudents(previousStudents => [
            ...previousStudents,
            student
        ])

        setQuery("")
    }


    // Remove Student

    function removeStudent(id: string) {

        setStudents(previousStudents =>

            previousStudents.filter(
                student => student.id !== id
            )
        )

        setFavorites(previousFavorites =>

            previousFavorites.filter(
                studentId => studentId !== id
            )
        )
    }


    return (
        <StudentContext.Provider
            value={{
                students,
                loading,
                query,
                setQuery,
                sortBy,
                setSortBy,
                favorites,
                toggleFavorite,
                addStudent,
                removeStudent
            }}
        >
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired
}