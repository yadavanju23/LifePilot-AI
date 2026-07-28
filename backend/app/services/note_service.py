from app.models.note import Note
from app.repositories.note_repository import NoteRepository


class NoteService:

    @staticmethod
    def get_notes(db):
        return NoteRepository.get_all(db)

    @staticmethod
    def get_note(db, note_id):
        return NoteRepository.get_by_id(db, note_id)

    @staticmethod
    def create_note(db, data):
        note = Note(
            title=data.title,
            content=data.content,
            category=data.category,
        )

        return NoteRepository.create(db, note)

    @staticmethod
    def update_note(db, note_id, data):
        note = NoteRepository.get_by_id(db, note_id)

        if not note:
            return None

        note.title = data.title
        note.content = data.content
        note.category = data.category

        NoteRepository.update(db)

        return note

    @staticmethod
    def delete_note(db, note_id):
        note = NoteRepository.get_by_id(db, note_id)

        if not note:
            return False

        NoteRepository.delete(db, note)

        return True
