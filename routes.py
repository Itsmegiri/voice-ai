from fastapi import APIRouter

router = APIRouter(prefix="/api", tags=["api"])


@router.get("/health")
def health():
    """Backend health check for frontend connection status."""
    return {"status": "ok", "service": "voice-ai-appointment-agent"}


@router.get("/config")
def get_config():
    """Return config the frontend may need (e.g. voice provider keys placeholders)."""
    return {
        "voiceEnabled": True,
        "appointmentApiReady": True,
    }
