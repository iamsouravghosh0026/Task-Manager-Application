import React, { useState, useEffect } from "react";
import './App.css'

function App() {
  //  Load todos from localStorage
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos
      ? JSON.parse(savedTodos)
      : [];
  });

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(false);


  const addTask = () => {
    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };


  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
    const E = todos.filter((todo) => todo.id === id)
    // console.log(E);
    setTask(E[0].text)
  }
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Completed") return todo.completed;
    if (filter === "Pending") return !todo.completed;
    return true;
  }
  );
  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-linear-to-br from-green-400 to-orange-600 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 dark:bg-black dark:text-white">
          <h1 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-white">
            Task Manager Application
          </h1>
          <div className="flex justify-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-lg bg-gray-800 text-white pr-3 pl-2 py-2 text-sm mb-4 cursor-pointer dark:bg-amber-200 dark:text-black">
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>

          {/* Input */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter a task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={addTask}
              disabled={task.length <= 3}
              className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition disabled:text-gray-700 disabled:bg-[rgb(249,244,244)] disabled:border"
            >Add</button>
          </div>

          {/* filter  */}
          <div className="flex justify-center gap-4 mb-4 text-sm">
            <label className="flex items-center gap-1 cursor-pointer" >
              <input
                type="radio"
                name="filter"
                checked={filter === "All"}
                onChange={() => setFilter("All")}
              />
              All
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="radio"
                name="filter"
                checked={filter === "Completed"}
                onChange={() => setFilter("Completed")}
              />
              Completed
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="radio"
                name="filter"
                checked={filter === "Pending"}
                onChange={() => setFilter("Pending")}
              />
              Pending
            </label>
          </div>

          {/* Todo List */}
          <ul className="space-y-2">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg dark:bg-indigo-200"
              >
                <input type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                />
                <span
                  onClick={() => toggleComplete(todo.id)}
                  className={`cursor-pointer ${todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                    }`}
                >
                  {todo.text}
                </span>
                <div>
                  <button
                    className="mr-2.5"
                    onClick={() => editTodo(todo.id)}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteTask(todo.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    ❌
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {todos.length === 0 && (
            <p className="text-center text-gray-400 mt-4">
              No tasks yet. Add one!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
