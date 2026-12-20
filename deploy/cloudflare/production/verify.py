#!/usr/bin/env python3
"""Verify the approved artifact at the official public URL; never publish."""
import hashlib
import http.client
import json
import pathlib
import re
import subprocess
import sys
import tempfile
from io import BytesIO
from urllib.parse import quote

BASE = "https://www.fracxa.com"


def fetch(url, expected_status):
    """Use the same HTTP client as the validated preview workflow, with explicit status."""
    with tempfile.TemporaryDirectory() as temp:
        body = pathlib.Path(temp) / "body"
        headers = pathlib.Path(temp) / "headers"
        result = subprocess.run(
            [
                "curl", "--silent", "--show-error", "--proto", "=https",
                "--connect-timeout", "10", "--max-time", "20",
                "--retry", "1", "--retry-delay", "2", "--retry-max-time", "40",
                "--header", "Accept-Encoding: identity",
                "--dump-header", str(headers), "--output", str(body),
                "--write-out", "%{http_code}", url,
            ],
            capture_output=True, text=True, check=False,
        )
        status = result.stdout.strip()
        print(f"GET {url} -> HTTP {status or 'unknown'} (curl {result.returncode})", flush=True)
        if result.returncode != 0:
            raise ValueError(f"{url}: curl transport error {result.returncode}")
        if status != str(expected_status):
            raise ValueError(f"{url}: expected HTTP {expected_status}, got {status}")
        # curl may record interim, proxy CONNECT or retry response headers.
        blocks = re.split(rb"\r?\n\r?\n", headers.read_bytes())
        final = next((block for block in reversed(blocks) if block.startswith(b"HTTP/")), None)
        if final is None:
            raise ValueError(f"{url}: missing HTTP response headers")
        message = http.client.parse_headers(BytesIO(final.partition(b"\n")[2] + b"\r\n\r\n"))
        return body.read_bytes(), message


def verify(root, revision, request=fetch):
    if not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError("Expected a full Git commit SHA")
    expected = {"commit": revision, "environment": "production"}
    if json.loads((root / "version.json").read_text()) != expected:
        raise ValueError("Artifact version does not match the approved revision")

    files = [p for p in root.rglob("*") if p.is_file() and p.name not in {"_headers", "404.html"}]
    # Check version and homepage first, then every remaining public file.
    priority = {"version.json": 0, "index.html": 1}
    files.sort(key=lambda p: (priority.get(p.relative_to(root).as_posix(), 2), p.as_posix()))
    if not (root / "index.html").is_file():
        raise ValueError("Artifact missing index.html")
    for path in files:
        relative = path.relative_to(root).as_posix()
        route = "/" if relative == "index.html" else "/" + quote(relative, safe="/")
        url = BASE + route + "?commit=" + revision
        body, headers = request(url, 200)
        if hashlib.sha256(body).digest() != hashlib.sha256(path.read_bytes()).digest():
            raise ValueError(f"{relative}: published SHA-256 mismatch")
        if relative == "index.html":
            robots = ",".join(headers.get_all("X-Robots-Tag", []))
            if "noindex" in robots.lower():
                raise ValueError("Official homepage has noindex")
            if "max-age=2592000" not in headers.get("Strict-Transport-Security", ""):
                raise ValueError("Official homepage missing expected HSTS")
            if headers.get("X-Content-Type-Options", "").lower() != "nosniff":
                raise ValueError("Official homepage missing nosniff")
    request(BASE + "/__fracxa_missing_" + revision, 404)
    print(f"PASS {len(files)} published files, HTTPS headers and 404", flush=True)


if __name__ == "__main__":
    try:
        verify(pathlib.Path(sys.argv[1]), sys.argv[2])
    except (OSError, ValueError, IndexError) as error:
        sys.exit(f"Verification failed: {error}")
