import { useContext, useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import { StudentContext } from './StudentContext'
import './App.css'

interface FormValues {
    name: string,
    id: string,
    major: string,
    gpa: string,
    courses: string
}

interface FormErrors {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string
}

const emptyForm: FormValues = {
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: ""
}

export default function AddStudentForm() {

    const context = useContext(StudentContext)

    const [form, setForm] =
        useState<FormValues>(emptyForm)

    const [errors, setErrors] =
        useState<FormErrors>({})

    const [notification, setNotification] =
        useState<{ message: string } | null>(null)


    // Auto-dismiss notification after 3 seconds

    useEffect(() => {

        if (notification === null) {
            return
        }

        const timer = setTimeout(() => {

            setNotification(null)

        }, 3000)

        return () => clearTimeout(timer)

    }, [notification])


    if (!context) {
        throw new Error("StudentProvider is missing")
    }

    const { students, addStudent } = context


    // Update input values

    function handleChange(
        field: keyof FormValues,
        value: string
    ) {

        setForm(previousForm => ({
            ...previousForm,
            [field]: value
        }))

        setErrors(previousErrors => ({
            ...previousErrors,
            [field]: undefined
        }))
    }


    // Validate form

    function validateForm(): FormErrors {

        const newErrors: FormErrors = {}

        if (form.name.trim() === "") {

            newErrors.name =
                "Full name is required."

        }


        if (form.id.trim() === "") {

            newErrors.id =
                "Student ID is required."

        }

        else if (!/^\d+$/.test(form.id.trim())) {

            newErrors.id =
                "Student ID must be numeric."

        }

        else if (

            students.some(student =>
                student.id.replace(/-/g, "") ===
                form.id.trim()
            )

        ) {

            newErrors.id =
                "Student ID already exists."

        }


        if (form.major.trim() === "") {

            newErrors.major =
                "Major is required."

        }


        const gpa = Number(form.gpa)

        if (form.gpa.trim() === "") {

            newErrors.gpa =
                "CGPA is required."

        }

        else if (
            !Number.isFinite(gpa) ||
            gpa < 0 ||
            gpa > 4
        ) {

            newErrors.gpa =
                "CGPA must be between 0 and 4.0."

        }

        return newErrors
    }


    // Form submission

    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault()

        const validationErrors = validateForm()

        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            return
        }


        addStudent({

            name: form.name.trim(),

            id: form.id.trim(),

            avatar: "",

            major: form.major.trim(),

            gpa: Number(form.gpa),

            courses: form.courses
                .split(",")
                .map(course => course.trim())
                .filter(course => course !== "")

        })


        setNotification({
            message: `${form.name.trim()} added successfully!`
        })

        setForm(emptyForm)

        setErrors({})
    }


    function resetForm() {

        setForm(emptyForm)

        setErrors({})

        setNotification(null)
    }


    return (

        <section
            className="formSection"
            id="addStudent"
        >

            <h2 className="sectionTitle">
                Add New Student
            </h2>

            <p className="formDescription">
                Register a student by entering academic information.
            </p>


            {notification && (

                <div
                    className="successNotification"
                    role="status"
                >
                    ✓ {notification.message}
                </div>

            )}


            <form
                className="studentForm"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="formGrid">

                    <div className="formGroup">

                        <label htmlFor="fullName">
                            Full Name *
                        </label>

                        <input
                            id="fullName"
                            type="text"
                            placeholder="Enter full name"
                            value={form.name}
                            onChange={event =>
                                handleChange(
                                    "name",
                                    event.target.value
                                )
                            }
                            className={
                                errors.name ? "invalidInput" : ""
                            }
                            aria-invalid={!!errors.name}
                        />

                        {errors.name && (
                            <span className="errorMessage">
                                {errors.name}
                            </span>
                        )}

                    </div>


                    <div className="formGroup">

                        <label htmlFor="studentId">
                            Student ID *
                        </label>

                        <input
                            id="studentId"
                            type="text"
                            inputMode="numeric"
                            placeholder="Enter numeric student ID"
                            value={form.id}
                            onChange={event =>
                                handleChange(
                                    "id",
                                    event.target.value
                                )
                            }
                            className={
                                errors.id ? "invalidInput" : ""
                            }
                            aria-invalid={!!errors.id}
                        />

                        {errors.id && (
                            <span className="errorMessage">
                                {errors.id}
                            </span>
                        )}

                    </div>


                    <div className="formGroup">

                        <label htmlFor="major">
                            Major *
                        </label>

                        <input
                            id="major"
                            type="text"
                            placeholder="Software Engineering"
                            value={form.major}
                            onChange={event =>
                                handleChange(
                                    "major",
                                    event.target.value
                                )
                            }
                            className={
                                errors.major ? "invalidInput" : ""
                            }
                            aria-invalid={!!errors.major}
                        />

                        {errors.major && (
                            <span className="errorMessage">
                                {errors.major}
                            </span>
                        )}

                    </div>


                    <div className="formGroup">

                        <label htmlFor="gpa">
                            CGPA *
                        </label>

                        <input
                            id="gpa"
                            type="number"
                            step="0.01"
                            min="0"
                            max="4"
                            placeholder="3.85"
                            value={form.gpa}
                            onChange={event =>
                                handleChange(
                                    "gpa",
                                    event.target.value
                                )
                            }
                            className={
                                errors.gpa ? "invalidInput" : ""
                            }
                            aria-invalid={!!errors.gpa}
                        />

                        {errors.gpa && (
                            <span className="errorMessage">
                                {errors.gpa}
                            </span>
                        )}

                    </div>

                </div>


                <div className="formGroup">

                    <label htmlFor="courses">
                        Enrolled Courses
                    </label>

                    <input
                        id="courses"
                        type="text"
                        placeholder="APWT, NLP, OS"
                        value={form.courses}
                        onChange={event =>
                            handleChange(
                                "courses",
                                event.target.value
                            )
                        }
                    />

                    <small>
                        Separate each course using a comma.
                    </small>

                </div>


                <div className="formButtons">

                    <button
                        type="submit"
                        className="addButton"
                    >
                        + Add Student
                    </button>

                    <button
                        type="button"
                        className="resetButton"
                        onClick={resetForm}
                    >
                        Reset Form
                    </button>

                </div>

            </form>

        </section>
    )
}