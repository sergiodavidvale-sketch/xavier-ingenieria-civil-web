-- WEB-043 D: candidate schema. No production data, credentials or provisioning.
-- Use a distinct fresh D1 database per environment. D1 enforces foreign keys.
CREATE TABLE projects (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT NOT NULL UNIQUE COLLATE NOCASE CHECK(length(trim(slug)) > 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE taxonomy_options (
  kind TEXT NOT NULL CHECK(kind IN ('category','service')),
  label TEXT NOT NULL CHECK(length(trim(label)) > 0),
  normalized_label TEXT NOT NULL CHECK(length(trim(normalized_label)) > 0),
  PRIMARY KEY(kind, normalized_label)
);
CREATE TABLE media_assets (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL CHECK(length(trim(name)) > 0),
  general INTEGER NOT NULL DEFAULT 0 CHECK(general IN (0,1)),
  state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','ready','deleting')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE media_objects (
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  variant TEXT NOT NULL CHECK(variant IN ('original','display','thumbnail')),
  object_key TEXT NOT NULL UNIQUE,
  mime TEXT NOT NULL,
  bytes INTEGER NOT NULL CHECK(bytes > 0),
  PRIMARY KEY(media_id,variant),
  CHECK((variant = 'original' AND mime IN ('image/jpeg','image/png','image/webp') AND bytes <= 10000000)
    OR (variant = 'display' AND mime = 'image/webp' AND bytes <= 500000)
    OR (variant = 'thumbnail' AND mime = 'image/webp' AND bytes <= 100000))
);
CREATE TABLE media_classifications (
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE RESTRICT,
  PRIMARY KEY(media_id, project_id)
);
CREATE INDEX media_classifications_project ON media_classifications(project_id,media_id);
-- Every saved revision is append-only through the future API. Retain references
-- from history as well as from active draft/publication; never store blobs in D1.
CREATE TABLE project_versions (
  id TEXT PRIMARY KEY NOT NULL,
  project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE RESTRICT,
  title TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT '',
  service TEXT NOT NULL DEFAULT '',
  construction TEXT NOT NULL DEFAULT '' CHECK(construction IN ('','En ejecución','Finalizado','En pausa')),
  year TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  story TEXT NOT NULL DEFAULT '',
  scope TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0 CHECK(featured IN (0,1)),
  sort_order INTEGER NOT NULL DEFAULT 10,
  cover_media_id TEXT REFERENCES media_assets(id) ON DELETE RESTRICT,
  before_media_id TEXT REFERENCES media_assets(id) ON DELETE RESTRICT,
  after_media_id TEXT REFERENCES media_assets(id) ON DELETE RESTRICT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(project_id,id)
);
CREATE INDEX version_cover ON project_versions(cover_media_id);
CREATE INDEX version_before ON project_versions(before_media_id);
CREATE INDEX version_after ON project_versions(after_media_id);
CREATE TABLE version_photos (
  version_id TEXT NOT NULL REFERENCES project_versions(id) ON DELETE RESTRICT,
  media_id TEXT NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
  position INTEGER NOT NULL CHECK(position >= 0),
  alt TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  approved INTEGER NOT NULL DEFAULT 0 CHECK(approved IN (0,1)),
  PRIMARY KEY(version_id,media_id), UNIQUE(version_id,position)
);
CREATE INDEX version_photos_media ON version_photos(media_id);
CREATE TABLE version_stages (
  version_id TEXT NOT NULL REFERENCES project_versions(id) ON DELETE RESTRICT,
  stage_id TEXT NOT NULL,
  position INTEGER NOT NULL CHECK(position >= 0),
  title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  media_id TEXT REFERENCES media_assets(id) ON DELETE RESTRICT,
  PRIMARY KEY(version_id,stage_id), UNIQUE(version_id,position)
);
CREATE INDEX version_stages_media ON version_stages(media_id);
CREATE TABLE project_heads (
  project_id TEXT PRIMARY KEY NOT NULL REFERENCES projects(id) ON DELETE RESTRICT,
  draft_version_id TEXT NOT NULL,
  published_version_id TEXT,
  archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1)),
  CHECK(archived = 0 OR published_version_id IS NULL),
  FOREIGN KEY(project_id,draft_version_id) REFERENCES project_versions(project_id,id) ON DELETE RESTRICT,
  FOREIGN KEY(project_id,published_version_id) REFERENCES project_versions(project_id,id) ON DELETE RESTRICT
);
-- Public query starts from the current pointer, never draft/history. The actual
-- API must still allowlist DTO fields and authorized, ready derivatives only.
CREATE VIEW published_projects AS
SELECT p.id, p.slug, v.id AS version_id, v.title, v.category, v.service,
       v.construction, v.year, v.summary, v.story, v.scope, v.featured, v.sort_order
FROM projects p JOIN project_heads h ON h.project_id = p.id
JOIN project_versions v ON v.project_id = h.project_id AND v.id = h.published_version_id
WHERE h.archived = 0;
-- Reserve the whole upload size before sending any bytes to R2, via the future
-- atomic quota check. Expired reservations release only after R2 reconciliation.
CREATE TABLE media_upload_reservations (
  id TEXT PRIMARY KEY NOT NULL,
  bytes INTEGER NOT NULL CHECK(bytes > 0 AND bytes <= 10600000),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX reservations_expiry ON media_upload_reservations(expires_at);
CREATE TABLE portfolio_audit (
  id TEXT PRIMARY KEY NOT NULL,
  action TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
