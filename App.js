import React, { useState } from "react";
import CanvasBoard from "./components/CanvasBoard";

function App() {
  const [aiResponse, setAiResponse] = useState("");

  const handleAIClean = async (drawingData) => {
    const response = await fetch("http://127.0.0.1:8000/ai-clean", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ drawing: drawingData }),
});

    const result = await response.json();
    setAiResponse(result.cleaned_drawing);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>AI-Assisted Collaborative Diagram Tool</h1>
      <CanvasBoard onAIClean={handleAIClean} />
      <div style={{ marginTop: "20px" }}>
        <h3>AI Cleaned Output:</h3>
        <pre>{aiResponse}</pre>
      </div>
    </div>
  );
}

export default App;
