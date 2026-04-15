import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white w-96 p-6 rounded-2xl shadow-xl">
        
        <h1 className="text-2xl font-bold text-center mb-4">
          To-Do App
        </h1>

        <div className="flex mb-4">
          <input
            className="flex-1 border p-2 rounded-l-lg"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded-r-lg"
          >
            Add
          </button>
        </div>

        <div>
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center bg-gray-100 p-2 mb-2 rounded-lg"
            >
              <span
                onClick={() => toggleTodo(todo.id)}
                className={`cursor-pointer ${
                  todo.done ? "line-through text-gray-400" : ""
                }`}
              >
                {todo.text}
              </span>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500"
              >
                ✖
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}