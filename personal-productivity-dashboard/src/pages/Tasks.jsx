import { useState, useEffect } from "react";

export default function Tasks() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // Load tasks
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };
  const addNote = () => {
  if (!note.trim()) return; // Prevents empty notes
  setNotes([...notes, note]);
  setNote("");
};

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // 🔍 Filter + Search Logic
  const filteredTasks = tasks.filter((t) => {
    const matchSearch = t.text.toLowerCase().includes(search.toLowerCase());

    if (filter === "completed") return t.completed && matchSearch;
    if (filter === "pending") return !t.completed && matchSearch;

    return matchSearch;
  });

  return (
    <div className="container">
      <h2>Task Manager</h2>

      {/* Add Task */}
      <input
        className="input"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={addTask}>Add</button>

      {/* 🔍 Search */}
      <input
        className="input"
        placeholder="Search task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🎯 Filter */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {/* Tasks */}
      <ul>
        {filteredTasks.map((t, i) => (
          <li key={i} className="task">
            <span
              onClick={() => toggleTask(i)}
              style={{
                textDecoration: t.completed ? "line-through" : "none",
              }}
            >
              {t.text}
            </span>

            <button onClick={() => deleteTask(i)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}