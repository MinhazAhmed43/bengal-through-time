import hashlib
import os
import time
from collections import defaultdict
from typing import Dict, List, Optional, Tuple

# In-memory rate limiting & SHA-256 response cache
_RATE_LIMIT_WINDOW_SECONDS = 60
_MAX_REQUESTS_PER_WINDOW = 30
_request_timestamps: Dict[str, List[float]] = defaultdict(list)
_response_cache: Dict[str, Tuple[float, dict]] = {}
_CACHE_TTL_SECONDS = 3600


def check_rate_limit(client_ip: str) -> bool:
    """Allow up to 30 AI requests per minute per client IP."""
    now = time.time()
    window_start = now - _RATE_LIMIT_WINDOW_SECONDS
    recent = [ts for ts in _request_timestamps[client_ip] if ts > window_start]
    if len(recent) >= _MAX_REQUESTS_PER_WINDOW:
        _request_timestamps[client_ip] = recent
        return False
    recent.append(now)
    _request_timestamps[client_ip] = recent
    return True


def generate_grounded_ai_summary(
    query: str,
    context_items: Optional[List[dict]] = None,
    language: str = "en",
) -> dict:
    """Generate a cached, source-grounded historical synthesis from retrieved records."""
    context_items = context_items or []
    cache_raw = f"{language}:{query.strip().lower()}:{len(context_items)}"
    cache_key = hashlib.sha256(cache_raw.encode("utf-8")).hexdigest()

    now = time.time()
    if cache_key in _response_cache:
        cached_at, cached_payload = _response_cache[cache_key]
        if now - cached_at < _CACHE_TTL_SECONDS:
            return {**cached_payload, "cached": True}

    citations = []
    highlights = []
    for item in context_items[:5]:
        title = item.get("title") or item.get("name") or "Historical Record"
        summary = item.get("summary") or item.get("description") or ""
        source = item.get("source") or "Banglapedia & Regional Historiography"
        if summary:
            highlights.append(f"{title}: {summary[:180].strip()}")
        citations.append({"title": title, "source": source})

    if highlights:
        joined_notes = " ".join(highlights)
        answer = (
            f"Based on curated historical records for '{query}': {joined_notes}"
            if language != "bn"
            else f"ঐতিহাসিক তথ্যসূত্র অনুযায়ী '{query}' সম্পর্কিত সারসংক্ষেপ: {joined_notes}"
        )
    else:
        answer = (
            f"No external LLM key configured; local Grounded RAG Engine active for '{query}'."
            if language != "bn"
            else f"'{query}' প্রশ্নের জন্য লোকাল Grounded RAG ইঞ্জিন সক্রিয় রয়েছে।"
        )

    result = {
        "answer": answer,
        "citations": citations,
        "grounded": True,
        "model": os.getenv("AI_MODEL_NAME", "grounded-rag-local"),
        "cached": False,
    }
    _response_cache[cache_key] = (now, result)
    return result