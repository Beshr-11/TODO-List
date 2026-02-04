import AddTask from "./components/AddTask"
import TodoList from "./components/TodoList"
import TodoSummary from "./components/TodoSummary"
import useTodos from "./hooks/useTodos"


function App() {
  const {
    todos,
    addtodo,
    setTodoCompleted,
    deleteTask,
    deleteAllCompleted,
  } = useTodos();

  return (
    <main className="py-52 h-screen space-y-7 overflow-auto">
      <h1 className="font-bold text-3xl text-center">Your Todos</h1>
      <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-6 space-y-6">
        <AddTask
          onSubmit={addtodo}
        />
        <TodoList
          todos={todos}
          setTodoCompleted={setTodoCompleted}
          onDelete={deleteTask}
        />
      </div>
      <TodoSummary
        todos={todos}
        deleteAllCompleted={deleteAllCompleted}
      />
    </main>
  )
}

export default App
