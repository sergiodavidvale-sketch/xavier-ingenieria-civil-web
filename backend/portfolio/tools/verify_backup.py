#!/usr/bin/env python3
"""Read-only verification of a trusted FRACXA D1 SQL export and R2 object copy.

Restores in memory, never connects to Cloudflare or modifies either input.
Requires Pillow for independent image decoding: python -m pip install Pillow.
Output contains private object keys and hashes; keep it with the private backup.
"""
import argparse
import hashlib
import json
import re
import sqlite3
from pathlib import Path

from PIL import Image

VARIANTS = {"original": (10_000_000, 12000), "display": (500_000, 1920), "thumbnail": (100_000, 480)}
FORMATS = {"image/jpeg": "JPEG", "image/png": "PNG", "image/webp": "WEBP"}
UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", re.I)


def sha256(path):
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def verify_image(path, mime, variant):
    limit, dimension = VARIANTS[variant]
    if path.stat().st_size > limit:
        raise ValueError("file exceeds variant size limit")
    with Image.open(path) as image:
        expected = FORMATS[mime]
        if image.format != expected or (variant != "original" and image.format != "WEBP"):
            raise ValueError("MIME or derivative format mismatch")
        if (max(image.size) > dimension or image.width * image.height > 40_000_000
                or getattr(image, "n_frames", 1) != 1):
            raise ValueError("invalid dimensions or animation")
        if variant != "original" and any(image.info.get(k) for k in ("icc_profile", "exif", "xmp")):
            raise ValueError("unexpected derivative metadata")
        image.verify()
    # verify() checks structure; load() separately exercises the decoder.
    with Image.open(path) as image:
        image.load()


def verify(sql_file, bucket_copy):
    sql_file = Path(sql_file)
    bucket_copy = Path(bucket_copy)
    if not sql_file.is_file() or not bucket_copy.is_dir():
        raise ValueError("Expected a trusted D1 SQL file and local R2 bucket copy directory.")
    errors = []
    objects = {}
    db = sqlite3.connect(":memory:")
    try:
        # Execute only a SQL export from the owner's trusted D1 database.
        db.executescript(sql_file.read_text(encoding="utf-8"))
        if db.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
            errors.append("SQLite integrity check failed")
        if db.execute("PRAGMA foreign_key_check").fetchone():
            errors.append("SQLite foreign key check failed")
        states = dict(db.execute("SELECT state,COUNT(*) FROM media_assets GROUP BY state"))
        if states.get("pending", 0) or states.get("deleting", 0):
            errors.append("Unresolved pending/deleting assets")
        reservations = db.execute("SELECT COUNT(*) FROM media_upload_reservations").fetchone()[0]
        if reservations:
            errors.append(f"Unresolved upload reservations: {reservations}")
        incomplete = db.execute("""
            SELECT a.id FROM media_assets a
            LEFT JOIN media_objects o ON a.id=o.media_id
            WHERE a.state='ready' GROUP BY a.id HAVING COUNT(o.variant)<>3
        """).fetchall()
        if incomplete:
            errors.append(f"Ready assets missing committed variants: {len(incomplete)}")
        for mid, variant, key, mime, size in db.execute(
            "SELECT media_id,variant,object_key,mime,bytes FROM media_objects ORDER BY object_key"
        ):
            if (not UUID.fullmatch(mid) or variant not in VARIANTS or mime not in FORMATS
                    or key != f"portfolio/{mid}/{variant}"):
                errors.append(f"Unexpected object key/variant/MIME: {key}")
                continue
            objects[key] = {"mime": mime, "variant": variant, "bytes": size}
        counts = {table: db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
                  for table in ("projects", "project_versions", "media_assets", "media_objects", "published_projects")}
    finally:
        db.close()

    files = set()
    for file in bucket_copy.rglob("*"):
        if file.is_symlink():
            errors.append(f"Symlink rejected: {file.relative_to(bucket_copy)}")
        elif file.is_file():
            files.add(file.relative_to(bucket_copy).as_posix())
    for key in sorted(files - objects.keys()):
        errors.append(f"Unregistered object: {key}")
    for key in sorted(objects.keys() - files):
        errors.append(f"Missing object: {key}")
    for key in sorted(files & objects.keys()):
        metadata = objects[key]
        path = bucket_copy / key
        # Reject paths which resolve outside the input or traverse a symlink.
        if any((bucket_copy / Path(*Path(key).parts[:i])).is_symlink()
               for i in range(1, len(Path(key).parts) + 1)):
            errors.append(f"Unsafe object path: {key}")
            continue
        if path.stat().st_size != metadata["bytes"]:
            errors.append(f"Byte count mismatch: {key}")
            continue
        try:
            verify_image(path, metadata["mime"], metadata["variant"])
            metadata["sha256"] = sha256(path)
        except Exception as exc:
            errors.append(f"Image validation failed: {key} ({type(exc).__name__}: {exc})")

    return {"status": "PASS" if not errors else "FAIL",
            "sql_sha256": sha256(sql_file), "counts": counts, "states": states,
            "reservations": reservations, "objects": objects, "issues": errors}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sql_export", type=Path)
    parser.add_argument("r2_copy", type=Path, help="Directory containing the exact portfolio/<id>/<variant> keys")
    args = parser.parse_args()
    try:
        result = verify(args.sql_export, args.r2_copy)
    except (OSError, sqlite3.Error, ValueError) as exc:
        result = {"status": "FAIL", "issues": [str(exc)]}
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
