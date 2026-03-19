import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Добавление новой задачи
  const addTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  // Переключение статуса (выполнено/нет)
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Удаление задачи
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todo-viewport">
      {/* Декоративные фоновые пятна */}
      <div className="blob blob-pink"></div>
      <div className="blob blob-purple"></div>

      <div className="todo-glass-card fade-in">
        <header className="todo-header">
          <div className="status-badge pulse">SYSTEM ACTIVE</div>
          <h1>TASK <span>TERMINAL</span></h1>
          <p className="subtitle">Управление процессами [v1.0]</p>
        </header>

        <form className="todo-input-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="Ожидание ввода задачи..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="add-task-btn">ADD</button>
        </form>

        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state">Список процессов пуст...</div>
          ) : (
            tasks.map((task) => (
              <div 
                key={task.id} 
                className={`task-glass-item ${task.completed ? "completed" : ""}`}
              >
                <div className="task-main" onClick={() => toggleTask(task.id)}>
                  <div className="neon-checkbox">
                    {task.completed && <div className="check-mark">✓</div>}
                  </div>
                  <span className="task-text">{task.text}</span>
                </div>
                <button 
                  className="delete-task-btn" 
                  onClick={() => deleteTask(task.id)}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <footer className="todo-footer">
          <div className="footer-stat">TOTAL: <b>{tasks.length}</b></div>
          <div className="footer-stat">DONE: <b>{tasks.filter(t => t.completed).length}</b></div>
        </footer>
      </div>
    </div>
  );
}