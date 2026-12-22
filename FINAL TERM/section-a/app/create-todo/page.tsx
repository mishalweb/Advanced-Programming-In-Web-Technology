"use client"
import { useState } from "react"
import axios from "axios"
import TodoResponse, { type Todo } from "../../components/TodoResponse"

type ErrorData = 
{
    userId?: string,
    title?: string
}

export default function CreateTodo() 
{
    const [formData, setFormData] = useState(
    {
        userId: "",
        title: "",
        completed: false
    })
    const [errorData, setErrorData] = useState<ErrorData>({})
    const [response, setResponse] = useState<Todo | null>(null)
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    function Validate() 
    {
        const errorObj: ErrorData = {}

        
        if (formData.userId === "") 
        {
            errorObj.userId = "User ID is required."
        } 
        else if (Number(formData.userId) <= 0) 
        {
            errorObj.userId = "User ID must be a positive number."
        }

        if (formData.title.trim().length === 0) 
        {
            errorObj.title = "Title is required."
        } 
        else if (formData.title.trim().length < 3) 
        {
            errorObj.title = "Title must contain at least 3 characters."
        }

        setErrorData(errorObj)
        return Object.keys(errorObj).length === 0
    }

    async function createTodo() 
    {
        setSubmitting(true)
        try 
        {
            const result = await axios.post<Todo>("https://jsonplaceholder.typicode.com/todos", 
            {
                userId: Number(formData.userId),
                title: formData.title.trim(),
                completed: formData.completed
            })
            setResponse(result.data)
        } 
        catch 
        {
            setError("Could not create the todo. Please try again.")
        } 
        finally 
        {
            setSubmitting(false)
        }
    }

    return (
        <main>
            <h1>Create Todo</h1>
            <form noValidate onSubmit={(e) => 
            {
                e.preventDefault()
                setResponse(null)
                setError("")
                if (Validate()) 
                {
                    createTodo()
                }
            }}>
                <label htmlFor="userId">User ID: </label>
                <input id="userId" type="number" value={formData.userId}
                    onChange={(e) => setFormData({ ...formData, userId: e.target.value })} />
                {errorData.userId && <p role="alert">{errorData.userId}</p>}
                <br />

                <label htmlFor="title">Title: </label>
                <input id="title" type="text" value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                {errorData.title && <p role="alert">{errorData.title}</p>}
                <br />

                <label htmlFor="completed">Completed: </label>
                <input id="completed" type="checkbox" checked={formData.completed}
                    onChange={(e) => setFormData({ ...formData, completed: e.target.checked })} />
                <br />

                <button type="submit" disabled={submitting}>Submit</button>
            </form>
            <TodoResponse response={response} error={error} />
            </main>
    )
}
