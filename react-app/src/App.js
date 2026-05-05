import React, { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoCounter from './components/TodoCounter';

function App() {
  const [todos, setTodos] = useState([]);

  // Load from local storage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('react-todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('react-todos', JSON.stringify(todos));
  }, [todos]);

  // Handlers
  const handleAdd = (text) => {
    const newTodo = { id: Date.now().toString(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="App">
      <div className="app-container">
        <h1>Todo List (React)</h1>
        
        <TodoForm onAdd={handleAdd} />
        
        <TodoCounter total={todos.length} completed={completedCount} />
        
        <TodoList 
          todos={todos} 
          onToggle={handleToggle} 
          onDelete={handleDelete} 
        />
      </div>
    </div>
  );
}

export default App;