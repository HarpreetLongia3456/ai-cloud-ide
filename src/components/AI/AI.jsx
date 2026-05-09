import "./AI.css";

export default function AI({
  aiSuggestion,
}) {

  return (

    <div className="ai-container">

      <div className="ai-heading">
        🤖 AI Code Analysis
      </div>

      <div className="ai-card">

        <pre className="ai-text">
          {aiSuggestion}
        </pre>

      </div>

    </div>
  );
}