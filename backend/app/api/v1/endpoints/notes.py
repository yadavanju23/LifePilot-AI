from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.note import NoteCreate, NoteResponse
from app.services.note_service import NoteService

router = APIRouter(
    prefix="/notes",
    tags=["Notes"]
)


@router.get("/", response_model=list[NoteResponse])
def get_notes(db: Session = Depends(get_db)):
    return NoteService.get_notes(db)


@router.get("/{note_id}", response_model=NoteResponse)
def get_note(note_id: int, db: Session = Depends(get_db)):
    note = NoteService.get_note(db, note_id)

    if not note:
        raise HTTPException(404, "Note not found")

    return note


@router.post("/", response_model=NoteResponse)
def create_note(note: NoteCreate, db: Session = Depends(get_db)):
    return NoteService.create_note(db, note)


@router.put("/{note_id}", response_model=NoteResponse)
def update_note(note_id: int, note: NoteCreate, db: Session = Depends(get_db)):
    updated = NoteService.update_note(db, note_id, note)

    if not updated:
        raise HTTPException(404, "Note not found")

    return updated


@router.delete("/{note_id}")
def delete_note(note_id: int, db: Session = Depends(get_db)):
    deleted = NoteService.delete_note(db, note_id)

    if not deleted:
        raise HTTPException(404, "Note not found")

    return {"message": "Note deleted successfully"}
