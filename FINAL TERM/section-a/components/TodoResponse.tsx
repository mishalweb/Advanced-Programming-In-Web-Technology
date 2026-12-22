export type Todo = 
{
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

type TodoResponseProps = 
{
    response: Todo | null,
    error: string
}

export default function TodoResponse({ response, error }: TodoResponseProps) 
{
    if (error) 
    {
        return <p role="alert">{error}</p>
    }

    if (!response) 
    {
        return null
    }

    return (
        <div>
            <p>id: {response.id}</p>
            <p>User id: {response.userId}</p>
            <p>Title: {response.title}</p>
            <p>Status: {response.completed ? "Completed" : "Pending"}</p>
        </div>
    )
}
