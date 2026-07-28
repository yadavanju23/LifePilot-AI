import { useEffect, useMemo, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import CreateNoteModal from "../components/notes/CreateNoteModal";
import DeleteNoteModal from "../components/notes/DeleteNoteModal";
import EditNoteModal from "../components/notes/EditNoteModal";
import NoteSearch from "../components/notes/NoteSearch";
import NoteTable from "../components/notes/NoteTable";
import "../styles/page-shell.css";
import { getNotes } from "../services/noteService";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      console.error("Error loading notes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleNoteCreated = async () => {
    setSubmitting(true);
    try {
      await fetchNotes();
    } finally {
      setSubmitting(false);
    }
  };

  const handleNoteUpdated = async () => {
    setSubmitting(true);
    try {
      await fetchNotes();
    } finally {
      setSubmitting(false);
    }
  };

  const openEditModal = (note) => {
    setSelectedNote(note);
    setIsEditOpen(true);
  };

  const openDeleteModal = (note) => {
    setSelectedNote(note);
    setIsDeleteOpen(true);
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch = note.title?.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = true;
      return matchesSearch && matchesCategory;
    });
  }, [notes, search]);

  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Knowledge</p>
            <h2>Notes</h2>
          </div>
          <button className="page-shell__primary" onClick={() => setIsCreateOpen(true)} type="button">
            + New Note
          </button>
        </div>

        <div className="page-shell__toolbar">
          <NoteSearch value={search} onChange={setSearch} />
        </div>

        <NoteTable notes={filteredNotes} loading={loading} onEdit={openEditModal} onDelete={openDeleteModal} />
      </section>

      <CreateNoteModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onNoteCreated={handleNoteCreated}
        loading={submitting}
      />

      <EditNoteModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedNote(null);
        }}
        note={selectedNote}
        onNoteUpdated={handleNoteUpdated}
        loading={submitting}
      />

      <DeleteNoteModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedNote(null);
        }}
        note={selectedNote}
        onNoteDeleted={handleNoteUpdated}
        loading={submitting}
      />
    </MainLayout>
  );
}
