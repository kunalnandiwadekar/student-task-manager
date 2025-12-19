import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");
  const [filter, setFilter] = useState("all");


  // Fetch task
  const fetchTasks = () => {
    fetch("http://localhost:5000/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, priority }),
    })
      .then(() => {
        setTitle("");
        setPriority("low");
        fetchTasks(); // refresh list
      })
      .catch((err) => console.error(err));
  };

  // Toggle task complete / incomplete
  const toggleComplete = (task) => {
    fetch(`http://localhost:5000/api/tasks/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !task.completed }),
    }).then(() => fetchTasks());
  };

  // Delete task
  const deleteTask = (id) => {
    fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    }).then(() => fetchTasks());
  };



  return (
    <div className="container">
      <h1>Student Task Manager</h1>
      <div className="filter-btns" style={{ marginBottom: "15px" }}>
        <button onClick={() => setFilter("all")}>All</button>{" "}
        <button onClick={() => setFilter("pending")}>Pending</button>{" "}
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
      {/* Add Task Form */}
      <form onSubmit={addTask} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit" className="add-btn">Add Task</button>
      </form>

      {/* Task List */}
      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <ul>
          {tasks
          .filter((task) => {
            if (filter === "pending") return !task.completed;
            if (filter === "completed") return task.completed;
            return true; // all
          })
          .map((task) => (
            <li key={task._id} className="task-item">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task)}
              />{" "}
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  marginRight: "10px",
                }}
              >
                <strong>{task.title}</strong> — {task.priority}
              </span>
              <button className="delete-btn" onClick={() => deleteTask(task._id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
