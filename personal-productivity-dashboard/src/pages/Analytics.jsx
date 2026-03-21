import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function Analytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;

    setData([
      { name: "Completed", value: completed },
      { name: "Pending", value: pending },
    ]);
  }, []);

  return (
    <div className="container">
      <h2>Analytics 📊</h2>

      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" />
      </BarChart>
    </div>
  );
}