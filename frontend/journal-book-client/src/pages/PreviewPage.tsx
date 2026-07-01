import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import type { JournalElement } from '../types/JournalElement';
import PreviewBook from '../components/PreviewBook/PreviewBook';

function PreviewPage() {
  const { id } = useParams();

  const storageKey = `journal-${id}-elements`;

  const [currentPage, setCurrentPage] = useState(1);

  const [elements] = useState<JournalElement[]>(() => {
    const savedElements = localStorage.getItem(storageKey);

    if (savedElements) {
      return JSON.parse(savedElements);
    }

    return [];
  });

  const validPages = elements
    .map((element) => element.page ?? 1)
    .filter((page) => Number.isFinite(page));

  const maxPage = validPages.length > 0 ? Math.max(...validPages) : 1;

  function goToPreviousPages() {
    setCurrentPage((page) => Math.max(1, page - 2));
  }

  function goToNextPages() {
    setCurrentPage((page) => {
      const nextPage = page + 2;

      if (nextPage > maxPage) {
        return page;
      }

      return nextPage;
    });
  }

  return (
    <main className="editor-page">
      <div className="editor-header">
        <section className="mode-switch">
          <Link to={`/journal/${id}/preview`} className="active">
            Preview
          </Link>
          <Link to={`/journal/${id}/edit`}>Edit</Link>
        </section>

        <div className="editor-info">
          <strong>Journal #{id}</strong>
          <span>|</span>
          <span>
            Pagina {currentPage} din {maxPage}
          </span>
        </div>
      </div>

      <section className="preview-book-area">
        <button className="preview-side-button left" onClick={goToPreviousPages}>
          ‹
        </button>

        <PreviewBook
          elements={elements}
          leftPage={currentPage}
          rightPage={currentPage + 1}
        />

        <button className="preview-side-button right" onClick={goToNextPages}>
          ›
        </button>
      </section>
    </main>
  );
}

export default PreviewPage;