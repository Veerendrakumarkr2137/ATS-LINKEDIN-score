import { useState } from "react";
import { loginUser } from "../api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await loginUser({ email, password });
      localStorage.setItem("token", res.token);
      alert("Login Success");
    } catch {
      alert("Error");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Welcome back 👋</h2>

        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}