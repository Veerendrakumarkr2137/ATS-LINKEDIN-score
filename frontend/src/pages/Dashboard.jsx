import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
        <h1>Hi Veerendra 👋</h1>
        <span className="badge-tester">Top Tester</span>
      </div>
      <p>Welcome to your ATS + LinkedIn Analyzer</p>

      <div className="tester-metrics">
        <div className="metric">
          <h4>Tests Run</h4>
          <p>124</p>
        </div>
        <div className="metric">
          <h4>Accuracy</h4>
          <p>98.4%</p>
        </div>
        <div className="metric">
          <h4>Rank</h4>
          <p>#1</p>
        </div>
      </div>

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