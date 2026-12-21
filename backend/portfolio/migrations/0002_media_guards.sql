-- Serialize media claims and references against deletion. Draft/history are retained.
CREATE TRIGGER version_media_ready BEFORE INSERT ON project_versions
WHEN EXISTS (
 SELECT 1 FROM media_assets WHERE id IN (NEW.cover_media_id,NEW.before_media_id,NEW.after_media_id) AND state <> 'ready'
)
BEGIN SELECT RAISE(ABORT,'media_not_ready'); END;
CREATE TRIGGER photo_media_ready BEFORE INSERT ON version_photos
WHEN EXISTS (SELECT 1 FROM media_assets WHERE id=NEW.media_id AND state <> 'ready')
BEGIN SELECT RAISE(ABORT,'media_not_ready'); END;
CREATE TRIGGER stage_media_ready BEFORE INSERT ON version_stages
WHEN EXISTS (SELECT 1 FROM media_assets WHERE id=NEW.media_id AND state <> 'ready')
BEGIN SELECT RAISE(ABORT,'media_not_ready'); END;
CREATE TRIGGER media_delete_guard BEFORE UPDATE OF state ON media_assets
WHEN NEW.state='deleting' AND (
 EXISTS(SELECT 1 FROM project_versions WHERE cover_media_id=OLD.id OR before_media_id=OLD.id OR after_media_id=OLD.id)
 OR EXISTS(SELECT 1 FROM version_photos WHERE media_id=OLD.id)
 OR EXISTS(SELECT 1 FROM version_stages WHERE media_id=OLD.id)
)
BEGIN SELECT RAISE(ABORT,'media_referenced'); END;
-- A ready item has all three committed objects. Pending uploads count via reservations.
CREATE TRIGGER media_ready_guard BEFORE UPDATE OF state ON media_assets
WHEN NEW.state='ready' AND (SELECT COUNT(*) FROM media_objects WHERE media_id=NEW.id) <> 3
BEGIN SELECT RAISE(ABORT,'media_incomplete'); END;
