import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/todos')
      .then(res => res.json())
      .then(data => setTodos(data))
  }, [])

  const addTask = () => {
    if (task.trim()) {
      fetch('http://localhost:5000/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task, status: false })
      })
        .then(res => res.json())
        .then(newTodo => {
          setTodos([...todos, newTodo])
          setTask('')
        })
    }
  }

  const toggleStatus = (id, currentStatus) => {
    fetch(`http://localhost:5000/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: !currentStatus })
    })
      .then(res => res.json())
      .then(() => {
        setTodos(todos.map(todo => 
          todo.id === id ? { ...todo, status: !currentStatus } : todo
        ))
      })
  }

  return (
    <div className="app">
      <h1>Todo App</h1>
      <div className="add-task">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a new task"
        />
        <button onClick={addTask} disabled={!task.trim()}>
          Add task
        </button>
      </div>
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.status}
              onChange={() => toggleStatus(todo.id, todo.status)}
            />
            <h2
              style={{
                textDecoration: todo.status ? 'line-through' : 'none',
              }}
            >
              {todo.task}
            </h2>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
