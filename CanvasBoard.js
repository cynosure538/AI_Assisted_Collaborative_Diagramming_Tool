import React, { useRef, useEffect, useState } from "react";
import socket from "../services/socket";

const CanvasBoard = ({ onAIClean }) => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [drawData, setDrawData] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctxRef.current = ctx;

    socket.onmessage = (event) => {
      const { x, y, type } = JSON.parse(event.data);
      if (type === "draw") {
        ctx.lineTo(x, y);
        ctx.stroke();
      } else if (type === "start") {
        ctx.beginPath();
        ctx.moveTo(x, y);
      }
    };
  }, []);

  const startDrawing = ({ nativeEvent }) => {
    const { offsetX, offsetY } = nativeEvent;
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(offsetX, offsetY);
    setDrawing(true);
    setDrawData((prev) => [...prev, { x: offsetX, y: offsetY, type: "start" }]);
    socket.send(JSON.stringify({ x: offsetX, y: offsetY, type: "start" }));
  };

  const draw = ({ nativeEvent }) => {
    if (!drawing) return;
    const { offsetX, offsetY } = nativeEvent;
    ctxRef.current.lineTo(offsetX, offsetY);
    ctxRef.current.stroke();
    setDrawData((prev) => [...prev, { x: offsetX, y: offsetY, type: "draw" }]);
    socket.send(JSON.stringify({ x: offsetX, y: offsetY, type: "draw" }));
  };

  const stopDrawing = () => setDrawing(false);

  const handleCleanClick = () => {
    onAIClean(drawData);
  };

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        onMouseDown={startDrawing}
        onMouseUp={stopDrawing}
        onMouseMove={draw}
        style={{ border: "2px solid #000", backgroundColor: "#fff" }}
      />
      <br />
      <button
        onClick={handleCleanClick}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        AI Clean-Up
      </button>
    </div>
  );
};

export default CanvasBoard;
