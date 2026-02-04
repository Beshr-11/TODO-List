import { useEffect, useState } from "react"
import type { Todo } from "../types/todos"

export default function useTodos() {
    const [todos, setTodos] = useState<Todo[]>(() => {
        const savedTodos: Todo[] = JSON.parse(localStorage.getItem("todos") || "[]")
        return savedTodos
    })

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))
    }, [todos])

    function setTodoCompleted(id: number, completed: boolean) {
        setTodos(prevTodos =>
            prevTodos.map(todo => (
                todo.id === id ? { ...todo, completed } : todo
            )
            ))
    }

    function addtodo(title: string) {
        setTodos((prevTodos: Todo[]) => [
            {
                id: Date.now(), // this data should come from db (there is no db for this webapp),
                // if u think about "prevTodos.length + 1" it will be a buggy solve (because delete function)
                title,
                completed: false,
            },
            ...prevTodos
        ])
    }

    function deleteTask(id: number) {
        setTodos((prevTodos: Todo[]) => prevTodos.filter(todo => todo.id !== id))
    }

    function deleteAllCompleted() {
        setTodos((prevTodos: Todo[]) => prevTodos.filter(todo => todo.completed !== true))
    }

    return {
        todos,
        setTodoCompleted,
        addtodo,
        deleteTask,
        deleteAllCompleted,
    }
}