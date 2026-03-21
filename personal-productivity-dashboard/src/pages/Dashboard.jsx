import { useEffect, useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="container">
      <h1>Dashboard 🚀</h1>

      <div className="stats">
        <div className="stat-card">
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <h2>🔥 5</h2>
          <p>Habit Streak</p>
        </div>
      </div>
    </div>
  );
}
