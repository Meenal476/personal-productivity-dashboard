import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Enter username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <div className="login-container">
  <div className="login-box">
    <h2>Login</h2>
    <input type="text" placeholder="Enter username" />
    <br /><br />
    <button>Login</button>
  </div>
</div>
      <br /><br />
      <button onClick={() => login(name)}>Login</button>
    </div>
  );
}
