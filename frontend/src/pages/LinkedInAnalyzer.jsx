import { useState } from "react";
import { analyzeLinkedIn } from "../api";

export default function LinkedinAnalyzer() {
  const [data, setData] = useState({});
  const [result, setResult] = useState(null);

  const submit = async () => {
    const res = await analyzeLinkedIn(data);
    setResult(res);
  };

  return (
    <div className="page">
      <h1>LinkedIn Analyzer</h1>

      <div className="card">
        <input placeholder="Headline" onChange={e => setData({...data, headline:e.target.value})} />
        <textarea placeholder="About" onChange={e => setData({...data, about:e.target.value})} />

        <button onClick={submit}>Analyze</button>
      </div>

      {result && (
        <div className="card">
          <div className="score-circle">{result.score}</div>
        </div>
      )}
    </div>
  );
}