import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Tasks from "./pages/Tasks";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Router>
      <Routes>
        
        {/* ✅ Login Page (NO sidebar) */}
        <Route path="/" element={<Login />} />

        {/* ✅ Protected Pages (WITH sidebar) */}
        <Route
          path="/dashboard"
          element={
            <div style={{ display: "flex" }}>
              <Sidebar />
              <Dashboard />
            </div>
          }
        />

        <Route
          path="/notes"
          element={
            <div style={{ display: "flex" }}>
              <Sidebar />
              <Notes />
            </div>
          }
        />

        <Route
          path="/tasks"
          element={
            <div style={{ display: "flex" }}>
              <Sidebar />
              <Tasks />
            </div>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;