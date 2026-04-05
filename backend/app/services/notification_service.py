from app.utils.websocket_manager import manager

async def push_notification(user_id: int, message: str, type: str = "alert"):
    """
    Simulates sending alerts and also pushes real-time WebSocket notifications.
    """
    print(f"[NOTIFICATION -> User {user_id}]: {message}")
    
    # Send real-time WebSocket message
    await manager.send_personal_message({
        "type": type,
        "message": message,
        "timestamp": "now" # In real app use datetime
    }, user_id)
    
    return True
