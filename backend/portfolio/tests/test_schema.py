"""Local SQLite smoke tests for the D1 candidate. No Cloudflare connection."""
from pathlib import Path
import sqlite3
import unittest

SCHEMA = Path(__file__).resolve().parents[1] / 'migrations' / '0001_portfolio.sql'

class SchemaTest(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(':memory:')
        self.addCleanup(self.db.close)
        self.db.execute('PRAGMA foreign_keys=ON')
        self.db.executescript(SCHEMA.read_text(encoding='utf-8'))
        self.db.executemany('INSERT INTO projects(id,slug) VALUES(?,?)', [('p1','uno'),('p2','dos')])
        self.db.executemany('INSERT INTO media_assets(id,name) VALUES(?,?)', [('m1','synthetic'),('m2','unused')])
        self.db.executemany('INSERT INTO project_versions(id,project_id,title) VALUES(?,?,?)', [('v1','p1','Published'),('v2','p1','Draft'),('v3','p2','Other')])
        self.db.execute("INSERT INTO project_heads VALUES('p1','v2','v1',0)")

    def rejects(self, query, params=()):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(query, params)

    def test_publication_and_withdrawal(self):
        self.assertEqual(self.db.execute('SELECT title FROM published_projects').fetchall(), [('Published',)])
        self.db.execute("UPDATE project_heads SET published_version_id=NULL WHERE project_id='p1'")
        self.assertEqual(self.db.execute('SELECT title FROM published_projects').fetchall(), [])

    def test_cross_project_revision_rejected(self):
        for field in ('draft_version_id','published_version_id'):
            self.rejects(f"UPDATE project_heads SET {field}='v3' WHERE project_id='p1'")
        self.rejects("UPDATE project_heads SET archived=1 WHERE project_id='p1'")

    def test_history_protects_media(self):
        self.db.execute("INSERT INTO version_photos VALUES('v1','m1',0,'synthetic','',1)")
        self.db.execute("UPDATE project_heads SET published_version_id=NULL WHERE project_id='p1'")
        self.rejects("DELETE FROM media_assets WHERE id='m1'")
        self.db.execute("DELETE FROM media_assets WHERE id='m2'")

    def test_cover_comparison_stage_protect_media(self):
        for field in ('cover_media_id','before_media_id','after_media_id'):
            self.db.execute(f"UPDATE project_versions SET {field}='m1' WHERE id='v1'")
            self.rejects("DELETE FROM media_assets WHERE id='m1'")
            self.db.execute(f"UPDATE project_versions SET {field}=NULL WHERE id='v1'")
        self.db.execute("INSERT INTO version_stages(version_id,stage_id,position,media_id) VALUES('v1','s',0,'m1')")
        self.rejects("DELETE FROM media_assets WHERE id='m1'")

    def test_classification_not_use_and_no_duplicate(self):
        self.db.executemany("INSERT INTO media_classifications VALUES('m2',?)", [('p1',),('p2',)])
        self.rejects("INSERT INTO media_classifications VALUES('m2','p1')")
        self.db.execute("DELETE FROM media_assets WHERE id='m2'")
        self.assertEqual(self.db.execute('SELECT count(*) FROM media_classifications').fetchone(),(0,))

    def test_storage_constraints(self):
        self.db.execute("INSERT INTO media_objects VALUES('m1','display','generated-key','image/webp',500000)")
        for variant,mime,size in [('original','application/pdf',100),('thumbnail','image/webp',100001),('original','image/jpeg',10000001)]:
            self.rejects("INSERT INTO media_objects VALUES('m1',?,'another-key',?,?)",(variant,mime,size))
        self.rejects("INSERT INTO media_upload_reservations(id,bytes,expires_at) VALUES('r',10600001,'2030-01-01')")

    def test_slug_unique(self):
        self.rejects("INSERT INTO projects(id,slug) VALUES('p3','UNO')")

if __name__ == '__main__':
    unittest.main(verbosity=2)
