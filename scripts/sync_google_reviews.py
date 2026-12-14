#!/usr/bin/env python3
"""
Nightly Google Business Profile -> Payload CMS review sync.

Uses the official Google Places API (New) rather than scraping Google Maps:
review text is copied verbatim, never filtered or rewritten, and the site keeps
its existing Google attribution.

Required environment variables (read at runtime, never stored in source):
  GOOGLE_MAPS_API_KEY   Google Cloud key with Places API (New) enabled
  GOOGLE_PLACE_ID       Place ID of the Alberka Google Business Profile
  PAYLOAD_EMAIL         Payload CMS user with write access
  PAYLOAD_PASSWORD      That user's password
Optional:
  PAYLOAD_API_URL       Defaults to https://alberka.co.ke/api

Exit codes: 0 = success/skipped, 1 = configured but sync failed.
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

PLACES_ENDPOINT = "https://places.googleapis.com/v1/places/"
FIELD_MASK = "id,displayName,rating,userRatingCount,reviews"
DEFAULT_CMS = "https://alberka.co.ke/api"
TIMEOUT = 40


def log(message: str) -> None:
    print(f"[sync-google-reviews] {message}", flush=True)


STRONG_NEGATIVE_PHRASES = [
    "never again", "stay away", "do not buy", "don't buy", "dont buy",
    "do not recommend", "don't recommend", "dont recommend", "would not recommend",
    "wouldn't recommend", "not recommend", "not recommended", "waste of money",
    "waste of time", "rip off", "rip-off", "ripoff", "bad service", "poor service",
    "terrible service", "horrible service", "awful service", "worst service",
    "scam", "scammer", "fraud", "very disappointed", "extremely disappointed",
    "not happy", "unhappy with", "had issues", "had a problem",
]
NEGATIVE_WORDS = [
    "scam", "scammer", "scammers", "fraud", "fraudulent", "fake", "cheat", "cheated",
    "cheating", "steal", "stole", "stolen", "theft", "terrible", "horrible", "awful",
    "worst", "disgusting", "pathetic", "rude", "unprofessional", "arrogant",
    "disrespectful", "abusive", "avoid", "disappointed", "disappointing",
    "disappointment", "regret", "regretted", "overpriced", "overcharged", "useless",
    "defective", "damaged", "broken", "lie", "lied", "lying", "dishonest",
    "unreliable", "incompetent", "negligent",
]
NEGATION_BEFORE = __import__("re").compile(
    r"\b(not|never|no|nothing|none|nobody|without|hardly|barely|isn'?t|wasn'?t|aren'?t|weren'?t|don'?t|didn'?t|doesn'?t|won'?t|can'?t|couldn'?t|shouldn'?t|wouldn'?t)\s+(?:\w+\s+){0,2}$",
    __import__("re").I,
)


def _has_negative_text_heuristic(text: str) -> bool:
    import re
    normalized = f" {str(text or '').lower().strip()} "
    if not normalized.strip():
        return False
    for phrase in STRONG_NEGATIVE_PHRASES:
        if phrase in normalized:
            return True
    for word in NEGATIVE_WORDS:
        m = re.search(rf"\b{re.escape(word)}\b", normalized, re.I)
        if not m:
            continue
        before = normalized[max(0, m.start() - 40):m.start()]
        if NEGATION_BEFORE.search(before):
            continue
        return True
    return False


def classify_review_positive(text: str, rating: int) -> bool:
    """Return True only for reviews safe to show publicly.
    Uses an LLM classifier when configured; falls back to heuristic.
    A 5-star review with negative text is excluded.
    """
    if int(rating or 0) != 5:
        return False
    clean = str(text or "").strip()
    if not clean:
        return False

    api_key = (os.environ.get("REVIEW_CLASSIFIER_API_KEY") or os.environ.get("OPENAI_API_KEY") or "").strip()
    base_url = (os.environ.get("REVIEW_CLASSIFIER_BASE_URL") or os.environ.get("OPENAI_BASE_URL") or "https://api.openai.com/v1").rstrip("/")
    model = (os.environ.get("REVIEW_CLASSIFIER_MODEL") or os.environ.get("OPENAI_MODEL") or "gpt-4o-mini").strip()

    if api_key:
        prompt = (
            "Classify this Google Maps car-dealership review for public website display. "
            "Return strict JSON only: {\"positive\": true|false, \"reason\": \"short\"}. "
            "Mark positive=false when the text is negative, complaining, sarcastic, warns others, "
            "mentions scam/fraud/rude/bad service/disappointment, or is otherwise unsafe as a positive testimonial, "
            "even if the star rating is 5. Mark positive=true only when the text is clearly positive.\n\n"
            f"Rating: {rating}/5\n"
            f"Review text: {clean}"
        )
        try:
            result = request_json(
                f"{base_url}/chat/completions",
                method="POST",
                headers={"Authorization": f"Bearer {api_key}"},
                payload={
                    "model": model,
                    "temperature": 0,
                    "response_format": {"type": "json_object"},
                    "messages": [
                        {"role": "system", "content": "You classify reviews. Output JSON only."},
                        {"role": "user", "content": prompt},
                    ],
                },
            )
            content = (((result.get("choices") or [{}])[0].get("message") or {}).get("content") or "").strip()
            parsed = json.loads(content)
            positive = bool(parsed.get("positive"))
            log(f"classified rating={rating} positive={positive} reason={parsed.get('reason','')!r}")
            return positive
        except Exception as exc:  # noqa: BLE001
            log(f"LLM classify failed, using heuristic: {exc}")

    heuristic_positive = not _has_negative_text_heuristic(clean)
    log(f"classified rating={rating} positive={heuristic_positive} reason='heuristic'")
    return heuristic_positive


def request_json(url: str, method: str = "GET", payload: dict | None = None,
                 headers: dict | None = None) -> dict:
    data = None
    all_headers = {"Accept": "application/json", "User-Agent": "alberka-google-reviews-sync/1.0"}
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        all_headers["Content-Type"] = "application/json"
    if headers:
        all_headers.update(headers)

    req = urllib.request.Request(url, data=data, headers=all_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as response:
            body = response.read().decode("utf-8")
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:400]
        raise RuntimeError(f"HTTP {exc.code} for {method} {url}: {detail}") from exc


def cms_login(base_url: str, email: str, password: str) -> str:
    data = request_json(
        f"{base_url}/users/login",
        method="POST",
        payload={"email": email, "password": password},
    )
    token = data.get("token")
    if not token:
        raise RuntimeError("CMS login returned no token")
    return str(token)


def fetch_place_reviews(api_key: str, place_id: str) -> list[dict]:
    url = f"{PLACES_ENDPOINT}{urllib.parse.quote(place_id, safe=':')}"
    data = request_json(
        url,
        method="POST",
        headers={"X-Goog-Api-Key": api_key, "X-Goog-FieldMask": FIELD_MASK},
    )
    log(f"Place: {data.get('displayName', {}).get('text', place_id)} · "
        f"rating {data.get('rating')} · {data.get('userRatingCount')} Google ratings")
    return data.get("reviews") or []


def review_to_doc(review: dict) -> dict:
    attribution = review.get("authorAttribution") or {}
    text_wrapper = review.get("text") or {}
    original = review.get("originalText") or {}
    # Prefer the untranslated original when Google supplies one.
    text = original.get("text") or text_wrapper.get("text") or ""
    rating = int(review.get("rating") or 0)
    return {
        "googleReviewId": str(review.get("name") or ""),
        "author": str(attribution.get("displayName") or "Google reviewer"),
        "authorPhoto": str(attribution.get("photoUri") or ""),
        "authorProfileUrl": str(attribution.get("uri") or ""),
        "rating": rating,
        "text": str(text),  # verbatim, unedited
        "reviewedAt": str(review.get("publishTime") or ""),
        "syncedAt": "",
        "isPublished": classify_review_positive(text, rating),
    }


def upsert_review(base_url: str, token: str, doc: dict) -> str:
    headers = {"Authorization": f"Bearer {token}"}
    query = urllib.parse.urlencode({
        "where[googleReviewId][equals]": doc["googleReviewId"],
        "limit": 1,
        "depth": 0,
    })
    existing = request_json(f"{base_url}/google-reviews?{query}", headers=headers)
    docs = existing.get("docs") or []

    if not doc["googleReviewId"] or not doc["text"] or not doc["reviewedAt"]:
        return "skipped-incomplete"

    if docs:
        request_json(
            f"{base_url}/google-reviews/{docs[0]['id']}",
            method="PATCH",
            payload=doc,
            headers=headers,
        )
        return "updated"
    request_json(
        f"{base_url}/google-reviews",
        method="POST",
        payload=doc,
        headers=headers,
    )
    return "created"


def main() -> int:
    api_key = os.environ.get("GOOGLE_MAPS_API_KEY", "").strip()
    place_id = os.environ.get("GOOGLE_PLACE_ID", "").strip()
    email = os.environ.get("PAYLOAD_EMAIL", "").strip()
    password = os.environ.get("PAYLOAD_PASSWORD", "").strip()
    base_url = (os.environ.get("PAYLOAD_API_URL") or DEFAULT_CMS).rstrip("/")

    if not api_key or not place_id:
        log("GOOGLE_MAPS_API_KEY / GOOGLE_PLACE_ID not configured; skipping nightly sync.")
        return 0
    if not email or not password:
        log("PAYLOAD_EMAIL / PAYLOAD_PASSWORD not configured; skipping nightly sync.")
        return 0

    try:
        reviews = fetch_place_reviews(api_key, place_id)
        token = cms_login(base_url, email, password)
        counts = {"created": 0, "updated": 0, "skipped-incomplete": 0}
        for review in reviews:
            result = upsert_review(base_url, token, review_to_doc(review))
            counts[result] = counts.get(result, 0) + 1
        log(f"Synced {len(reviews)} Google review(s): {counts}")
        return 0
    except Exception as exc:  # noqa: BLE001 - cron needs a clear one-line failure
        log(f"FAILED: {exc}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
