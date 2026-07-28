from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.db.database import Base
from app.schemas.note import NoteCreate
from app.services.note_service import NoteService


def test_note_service_crud():
    engine = create_engine("sqlite:///:memory:")
    TestingSessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)

    Base.metadata.create_all(bind=engine)

    db = TestingSessionLocal()
    try:
        created = NoteService.create_note(db, NoteCreate(title="Test note", content="Body", category="Work"))

        assert created.id is not None
        assert created.title == "Test note"
        assert created.content == "Body"
        assert created.category == "Work"

        fetched = NoteService.get_note(db, created.id)
        assert fetched is not None
        assert fetched.title == "Test note"

        updated = NoteService.update_note(
            db,
            created.id,
            NoteCreate(title="Updated note", content="New body", category="Personal"),
        )
        assert updated is not None
        assert updated.title == "Updated note"
        assert updated.category == "Personal"

        deleted = NoteService.delete_note(db, created.id)
        assert deleted is True
        assert NoteService.get_note(db, created.id) is None
    finally:
        db.close()
