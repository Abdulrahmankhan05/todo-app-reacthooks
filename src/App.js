import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  // useState: Manages the list of todos
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // useState: Manages input field value
  const [inputValue, setInputValue] = useState('');

  // useEffect: Saves todos to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Event handlers
  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };
    setTodos(prevTodos => [newTodo, ...prevTodos]);
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const handleToggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const incompleteTasks = todos.filter(todo => !todo.completed).length;

  return (
    <div className="app-container">
      <div className="todo-app">
        <header className="app-header">
          <h1>✓ My Todo List</h1>
          <p className="subtitle">Stay organized and productive</p>
        </header>

        <div className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className="todo-input"
          />
          <button onClick={handleAddTodo} className="add-btn">
            Add Task
          </button>
        </div>

        {todos.length > 0 && (
          <div className="task-counter">
            <span className="counter-text">
              {incompleteTasks} {incompleteTasks === 1 ? 'task' : 'tasks'} left
            </span>
            <span className="total-tasks">
              {todos.length} total
            </span>
          </div>
        )}

        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </div>
    </div>
  );
}

export default App;