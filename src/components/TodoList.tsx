import type { Todo } from "../types/todos";
import TodoItem from "./TodoItem";

export default function TodoList(
    {
        todos,
        setTodoCompleted,
        onDelete
    }: {
        todos: Todo[],
        setTodoCompleted: (id: number, completed: boolean) => void,
        onDelete: (id: number) => void
    }
) {
    const todosSorted = todos.sort((a, b) => {
        if (a.completed === b.completed) {
            return b.id - a.id;
        }
        return a.completed ? 1 : -1
    })
    return (
        <>
            <div className="space-y-2">
                {todosSorted.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onComplatedChange={setTodoCompleted}
                        onDelete={onDelete}
                    />
                ))}
            </div>
            {todos.length === 0 && (
                <p className="text-gray-400 text-center text-sm">
                    No Task has been added yet. Add a new one above.
                </p>
            )}
        </>
    )
}