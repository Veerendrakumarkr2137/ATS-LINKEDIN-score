import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="nav">
      <h2>ATS + LinkedIn</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/resume">Resume ATS</Link>
        <Link to="/linkedin">LinkedIn Analyzer</Link>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}