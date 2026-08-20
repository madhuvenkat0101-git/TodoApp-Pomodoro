import React, { useEffect, useState } from "react";
import './Todo.css'

function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const addTodo = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updated = todos.map((item, index) =>
        index === editIndex
          ? { ...item, text: task }
          : item
      );

      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([
        ...todos,
        {
          text: task,
          completed: false,
        },
      ]);
    }

    setTask("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTodo = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  const toggleComplete = (index) => {
    const updated = todos.map((item, i) =>
      i === index
        ? {
            ...item,
            completed: !item.completed,
          }
        : item
    );

    setTodos(updated);
  };


  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime((previousTime) => {
        if (previousTime <= 1) {
          setIsRunning(false);
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const formattedTime =
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0");

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTime(25 * 60);
  };

return (
  <div className="todo-app">

    <div className="app-container">

      {/* HEADER */}
      <header className="app-header">
        <h1>🍅 FocusFlow</h1>
        <p>
          Organize your tasks and stay focused with Pomodoro
        </p>
      </header>


      <div className="dashboard">

        {/* ================= TODO CARD ================= */}

        <section className="card">

          <h2 className="card-title">
            📝 My Tasks
          </h2>

          <div className="todo-input-area">

            <input
              className="todo-input"
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="What do you need to accomplish?"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addTodo();
                }
              }}
            />

            <button
              className="add-btn"
              onClick={addTodo}
            >
              {editIndex !== null ? "Update" : "Add Task"}
            </button>

          </div>


          <ul className="todo-list">

            {todos.map((item, index) => (

              <li
                className="todo-item"
                key={index}
              >

                <div className="todo-content">

                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() =>
                      toggleComplete(index)
                    }
                  />

                  <span
                    className={
                      item.completed
                        ? "todo-text completed"
                        : "todo-text"
                    }
                  >
                    {item.text}
                  </span>

                </div>


                <div className="todo-actions">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editTodo(index)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteTodo(index)
                    }
                  >
                    Delete
                  </button>

                </div>

              </li>

            ))}

          </ul>

          {todos.length === 0 && (
            <p
              style={{
                textAlign: "center",
                color: "#94a3b8",
                padding: "25px 0"
              }}
            >
              No tasks yet. Add your first task! ✨
            </p>
          )}

        </section>


        {/* ================= POMODORO CARD ================= */}

        <section className="card pomodoro-card">

          <h2 className="card-title">
            🍅 Pomodoro Timer
          </h2>

          <p className="pomodoro-description">
            Focus for 25 minutes, then take a short break.
          </p>


          <div className="timer-circle">

            <span className="timer-label">
              {isRunning ? "FOCUSING" : "READY"}
            </span>

            <span className="timer-time">
              {formattedTime}
            </span>

          </div>


          <div className="timer-buttons">

            <button
              className="timer-btn start-btn"
              onClick={toggleTimer}
            >
              {isRunning ? "⏸ Pause" : "▶ Start"}
            </button>

            <button
              className="timer-btn reset-btn"
              onClick={resetTimer}
            >
              ↻ Reset
            </button>

          </div>


          <p className="timer-status">
            {isRunning
              ? "🔥 Stay focused. You've got this!"
              : "Ready when you are."}
          </p>

        </section>

      </div>

    </div>

  </div>
);
}

export default TodoApp;