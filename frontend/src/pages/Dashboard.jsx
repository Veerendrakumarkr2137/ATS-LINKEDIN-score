import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Hi Veerendra 👋</h1>
      <p>Welcome to your ATS + LinkedIn Analyzer</p>

      <div className="dashboard-cards">
        <div className="small-card" onClick={() => navigate("/resume")}>
          <h3>Resume ATS</h3>
          <p>Analyze your resume score</p>
        </div>

        <div className="small-card" onClick={() => navigate("/linkedin")}>
          <h3>LinkedIn</h3>
          <p>Optimize your profile</p>
        </div>
      </div>
    </div>
  );
}