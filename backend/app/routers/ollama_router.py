from typing import Annotated

from fastapi import APIRouter, HTTPException
from httpx import RequestError, TimeoutException
from ollama import Client, ResponseError
from pydantic import BaseModel, StringConstraints, ValidationError

from app.core.config import settings


router = APIRouter(prefix="/ollama", tags=["Ollama"])
client = Client(host=settings.OLLAMA_BASE_URL, timeout=settings.OLLAMA_TIMEOUT_SECONDS)


class GenerateRequest(BaseModel):
    prompt: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=16000)]


class GenerateResponse(BaseModel):
    model: str
    response: str


@router.post("/generate", response_model=GenerateResponse)
def generate(data: GenerateRequest) -> GenerateResponse:
    try:
        reply = client.generate(model=settings.OLLAMA_MODEL, prompt=data.prompt, stream=False)
        return GenerateResponse(model=reply.model, response=reply.response)
    except ResponseError as exc:
        detail = "Configured Ollama model was not found" if exc.status_code == 404 else "Ollama generation failed"
        raise HTTPException(status_code=502, detail=detail) from exc
    except TimeoutException as exc:
        raise HTTPException(status_code=504, detail="Ollama request timed out") from exc
    except (ConnectionError, RequestError) as exc:
        raise HTTPException(status_code=503, detail="Unable to connect to Ollama") from exc
    except (ValidationError, ValueError) as exc:
        raise HTTPException(status_code=502, detail="Ollama returned an invalid response") from exc
