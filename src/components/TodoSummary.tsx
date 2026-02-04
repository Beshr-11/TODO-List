import type { Todo } from "../types/todos";

export default function TodoSummary(
    {
        todos,
        deleteAllCompleted,
    }: {
        todos: Todo[]
        deleteAllCompleted: () => void
    }
) {
    const completedTodos = todos.filter(todo => todo.completed)

    return (
        <div className="text-center space-y-2">
            {completedTodos.length === 0 ? (
                <p className="text-sm font-medium text-gray-500">
                    no todos completed
                </p>
            ) : (
                <>
                    <p className="text-sm font-medium text-gray-500">
                        {completedTodos.length} / {todos.length} todos completed
                    </p>
                    <button
                        onClick={deleteAllCompleted}
                        className="text-red-500 hover:underline text-sm font-medium"
                    >
                        Delete all completed
                    </button>
                </>
            )}
        </div>
    )
}