from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from utils.ai_service import clean_drawing

app = FastAPI()

# ✅ FIXED CORS CONFIGURATION
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # <-- temporarily allow everything to fix CORS
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

active_connections = []

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    active_connections.append(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            for conn in active_connections:
                if conn != websocket:
                    await conn.send_text(data)
    except WebSocketDisconnect:
        active_connections.remove(websocket)


@app.post("/ai-clean")
async def ai_clean(data: dict):
    user_drawing = data.get("drawing", "")
    cleaned = clean_drawing(str(user_drawing))
    return JSONResponse({"cleaned_drawing": cleaned})
