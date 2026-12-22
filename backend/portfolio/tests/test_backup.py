import importlib.util
import sqlite3
import tempfile
import unittest
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("verify_backup", ROOT / "tools/verify_backup.py")
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)
MID = "00000000-0000-4000-8000-000000000001"


class BackupVerificationTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        root = Path(self.tmp.name)
        self.sql = root / "backup.sql"
        self.bucket = root / "bucket"
        self.folder = self.bucket / "portfolio" / MID
        self.folder.mkdir(parents=True)
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        for name in ("0001_portfolio.sql", "0002_media_guards.sql"):
            self.db.executescript((ROOT / "migrations" / name).read_text())
        self.db.execute("INSERT INTO media_assets(id,name) VALUES(?,?)", (MID, "Synthetic"))
        for variant, fmt in (("original", "PNG"), ("display", "WEBP"), ("thumbnail", "WEBP")):
            out = self.folder / variant
            Image.new("RGB", (80, 60), (20, 50, 80)).save(out, format=fmt)
            self.db.execute("INSERT INTO media_objects VALUES(?,?,?,?,?)",
                            (MID, variant, f"portfolio/{MID}/{variant}",
                             "image/png" if fmt == "PNG" else "image/webp", out.stat().st_size))
        self.db.execute("UPDATE media_assets SET state='ready' WHERE id=?", (MID,))
        self.dump()

    def dump(self):
        self.db.commit()
        self.sql.write_text("\n".join(self.db.iterdump()), encoding="utf-8")

    def test_restore_and_decode_all_three_variants(self):
        report = MODULE.verify(self.sql, self.bucket)
        self.assertEqual(report["status"], "PASS", report)
        self.assertEqual(report["counts"]["media_objects"], 3)
        self.assertTrue(all(len(item["sha256"]) == 64 for item in report["objects"].values()))

    def test_missing_and_orphan_objects_fail(self):
        (self.folder / "thumbnail").unlink()
        (self.folder / "unexpected").write_bytes(b"orphan")
        report = MODULE.verify(self.sql, self.bucket)
        self.assertEqual(report["status"], "FAIL")
        self.assertTrue(any("Missing object" in issue for issue in report["issues"]))
        self.assertTrue(any("Unregistered object" in issue for issue in report["issues"]))

    def test_corrupted_image_with_same_length_fails(self):
        path = self.folder / "display"
        path.write_bytes(b"x" * path.stat().st_size)
        report = MODULE.verify(self.sql, self.bucket)
        self.assertEqual(report["status"], "FAIL")
        self.assertTrue(any("Image validation failed" in issue for issue in report["issues"]))

    def test_reservation_is_not_treated_as_clean_backup(self):
        self.db.execute("INSERT INTO media_upload_reservations(id,bytes,expires_at) VALUES(?,?,?)",
                        ("unsafe", 100, "2026-12-21 00:00:00"))
        self.dump()
        report = MODULE.verify(self.sql, self.bucket)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["reservations"], 1)


if __name__ == "__main__":
    unittest.main()
