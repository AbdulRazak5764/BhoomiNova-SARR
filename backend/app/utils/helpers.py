from typing import Any, Dict, TypeVar, Generic, Optional
from pydantic import BaseModel
import logging

# Logging Setup
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger("bhoominova")

T = TypeVar("T")

class StandardResponse(BaseModel, Generic[T]):
    success: bool
    message: str
    data: Optional[T] = None

def format_response(success: bool, message: str, data: Any = None) -> StandardResponse[Any]:
    return StandardResponse(success=success, message=message, data=data)

def parse_pagination(skip: int = 0, limit: int = 100) -> Dict[str, int]:
    return {
        "skip": max(0, skip),
        "limit": min(100, max(1, limit))
    }
