import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:5000/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // 1. READ: Lấy dữ liệu từ BE
  useEffect(() => {
    axios.get(API_URL).then(res => setTodos(res.data));
  }, []);

  // 2. CREATE: Thêm mới
  const addTodo = async (e) => {
    e.preventDefault();
    if (!input) return;
    const res = await axios.post(API_URL, { content: input });
    setTodos([res.data, ...todos]);
    setInput("");
  };

  // 3. UPDATE: Đánh dấu hoàn thành
  const toggleTodo = async (id, status) => {
    const res = await axios.put(`${API_URL}/${id}`, { isCompleted: !status });
    setTodos(todos.map(t => t._id === id ? res.data : t));
  };

  // 4. DELETE: Xóa
  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setTodos(todos.filter(t => t._id !== id));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2>Todo App MERN</h2>
      <form onSubmit={addTodo}>
        <input value={input} onChange={(e) => setInput(e.target.value)} />
        <button type="submit">Thêm</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo._id} style={{ display: 'flex', justifyContent: 'space-between', margin: '10px 0' }}>
            <span 
              onClick={() => toggleTodo(todo._id, todo.isCompleted)}
              style={{ textDecoration: todo.isCompleted ? 'line-through' : 'none', cursor: 'pointer' }}
            >
              {todo.content}
            </span>
            <button onClick={() => deleteTodo(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;