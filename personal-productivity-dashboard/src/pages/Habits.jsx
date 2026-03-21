import { useState, useEffect } from "react";

export default function Habits() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("habits")) || [];
    setHabits(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!habit) return;
    setHabits([...habits, { name: habit, streak: 0, done: false }]);
    setHabit("");
  };

  const markDone = (index) => {
    const newHabits = [...habits];
    if (!newHabits[index].done) {
      newHabits[index].streak += 1;
      newHabits[index].done = true;
    }
    setHabits(newHabits);
  };

  return (
    <div>
      <h2>Habit Tracker page</h2>

      <input
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
        placeholder="New habit"
      />
      <button onClick={addHabit}>Add</button>

      <ul>
        {habits.map((h, i) => (
          <li key={i}>
            {h.name} 🔥 {h.streak}
            <button onClick={() => markDone(i)}>Done</button>
          </li>
        ))}
      </ul>
    </div>
  );
}