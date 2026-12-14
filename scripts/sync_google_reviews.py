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
    return {
        "googleReviewId": str(review.get("name") or ""),
        "author": str(attribution.get("displayName") or "Google reviewer"),
        "authorPhoto": str(attribution.get("photoUri") or ""),
        "authorProfileUrl": str(attribution.get("uri") or ""),
        "rating": int(review.get("rating") or 0),
        "text": str(text),  # verbatim, unedited
        "reviewedAt": str(review.get("publishTime") or ""),
        "syncedAt": "",
        "isPublished": True,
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
