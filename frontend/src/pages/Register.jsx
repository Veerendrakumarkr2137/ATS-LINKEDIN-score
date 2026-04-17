import { useState } from "react";
import { registerUser } from "../api";

export default function Register() {
  const [data, setData] = useState({});

  const handleRegister = async () => {
    await registerUser(data);
    alert("Registered!");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <input className="input" placeholder="Name" onChange={e => setData({...data, name:e.target.value})}/>
        <input className="input" placeholder="Email" onChange={e => setData({...data, email:e.target.value})}/>
        <input className="input" placeholder="Password" type="password" onChange={e => setData({...data, password:e.target.value})}/>

        <button className="btn" onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}