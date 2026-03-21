import { NavLink } from "react-router-dom";
import { FaHome, FaTasks, FaStickyNote, FaFire, FaChartBar } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

<ThemeToggle />

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">⚡ Productivity</h2>

      <nav>
        <NavLink to="/" className="link">
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to="/tasks" className="link">
          <FaTasks /> Tasks
        </NavLink>

        <NavLink to="/notes" className="link">
          <FaStickyNote /> Notes
        </NavLink>

        <NavLink to="/habits" className="link">
          <FaFire /> Habits
        </NavLink>

        <NavLink to="/analytics" className="link">
          <FaChartBar /> Analytics
        </NavLink>
      </nav>
    </div>
  );
}
