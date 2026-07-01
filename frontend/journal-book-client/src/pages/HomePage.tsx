import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  createJournal,
  deleteJournal,
  getJournals,
  updateJournal,
  type JournalDto,
} from '../services/journalService';

function HomePage() {
  const [journals, setJournals] = useState<JournalDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJournals();
  }, []);

  async function loadJournals() {
    try {
      const data = await getJournals();
      setJournals(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateJournal() {
    const title = window.prompt('Introdu titlul jurnalului:');

    if (!title || title.trim() === '') {
      return;
    }

    try {
      const newJournal = await createJournal({
        title: title.trim(),
      });

      setJournals((currentJournals) => [...currentJournals, newJournal]);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDeleteJournal(id: number) {
    const confirmed = window.confirm('Sigur vrei sa stergi jurnalul?');

    if (!confirmed) {
      return;
    }

    try {
      await deleteJournal(id);

      setJournals((currentJournals) =>
        currentJournals.filter((journal) => journal.id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function handleRenameJournal(id: number, currentTitle: string) {
    const newTitle = window.prompt('Introdu noul titlu:', currentTitle);

    if (!newTitle || newTitle.trim() === '') {
      return;
    }

    try {
      const updatedJournal = await updateJournal(id, newTitle.trim());

      setJournals((currentJournals) =>
        currentJournals.map((journal) =>
          journal.id === id ? updatedJournal : journal
        )
      );
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main className="home-page">
      <section className="hero">
        <h1>My Journals</h1>
        <p>Creeaza jurnale, albume foto si carnete de notite digitale.</p>

        <button className="create-button" onClick={handleCreateJournal}>
          + Create New Journal
        </button>
      </section>

      <section className="journal-grid">
        {loading && <p>Se incarca jurnalele...</p>}

        {!loading && journals.length === 0 && (
          <p>Nu exista jurnale momentan.</p>
        )}

        {journals.map((journal) => (
          <article className="journal-card" key={journal.id}>
            <h2>{journal.title}</h2>

            <p>{new Date(journal.createdAt).toLocaleDateString()}</p>

            <div className="journal-links">
              <Link to={`/journal/${journal.id}/preview`}>Open Preview</Link>
              <Link to={`/journal/${journal.id}/edit`}>Edit</Link>
            </div>

            <div className="journal-card-actions">
              <button
                className="rename-journal-button"
                onClick={() => handleRenameJournal(journal.id, journal.title)}
              >
                Rename
              </button>

              <button
                className="delete-journal-button"
                onClick={() => handleDeleteJournal(journal.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default HomePage;