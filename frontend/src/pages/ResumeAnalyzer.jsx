import { useState } from "react";
import { analyzeResume } from "../api";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    const form = new FormData();
    form.append("resume", file);
    form.append("jobTitle", "Full Stack Developer");

    const res = await analyzeResume(form);
    setResult(res);
  };

  return (
    <div className="page">
      <h1>Resume ATS Analyzer</h1>

      <div className="card">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleSubmit}>Analyze Resume</button>
      </div>

      {result && (
        <div className="card">
          <div className="score-circle">{result.score}%</div>

          <p>Keyword Score: {result.breakdown.keywordScore}</p>
          <p>Length Score: {result.breakdown.lengthScore}</p>
          <p>Structure Score: {result.breakdown.structureScore}</p>

          <div className="result">
            <h4>Suggestions:</h4>
            {result.suggestions.map((s, i) => <p key={i}>• {s}</p>)}
          </div>
        </div>
      )}
    </div>
  );
}