from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends
from app.utils.websocket_manager import manager
from app.services.auth_service import get_current_user
from app.models.user_model import User
from app.utils.helpers import logger

router = APIRouter(prefix="/ws", tags=["websocket"])

@router.websocket("/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: int):
    """
    WebSocket endpoint for real-time notifications.
    Usage: ws://localhost:8000/api/ws/{user_id}
    """
    await manager.connect(user_id, websocket)
    try:
        # Keep connection open and wait for messages (optional)
        while True:
            data = await websocket.receive_text()
            # Handle incoming client messages if any
            logger.info(f"[WS] Message from user {user_id}: {data}")
    except WebSocketDisconnect:
        manager.disconnect(user_id)
        logger.info(f"[WS] User {user_id} disconnected.")
    except Exception as e:
        manager.disconnect(user_id)
        logger.error(f"[WS] WS Error for user {user_id}: {e}")
