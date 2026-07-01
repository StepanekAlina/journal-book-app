import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { JournalElement } from '../types/JournalElement';
import Book from '../components/Book/Book';
import Toolbar from '../components/Toolbar/Toolbar';
import PropertiesPanel from '../components/PropertiesPanel/PropertiesPanel';

function EditPage() {
  const { id } = useParams();

  const storageKey = `journal-${id}-elements`;

  const [elements, setElements] = useState<JournalElement[]>(() => {
    const savedElements = localStorage.getItem(storageKey);

    if (savedElements) {
      return JSON.parse(savedElements);
    }

    return [];
  });

  const [selectedElementId, setSelectedElementId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [activePage, setActivePage] = useState(1);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(elements));
  }, [elements, storageKey]);

  function handleAddText() {
    const newElement: JournalElement = {
      id: Date.now(),
      type: 'text',
      content: 'Text nou',
      x: 60,
      y: 60,
      width: 220,
      height: 100,
      page: activePage,
    };

    setElements((currentElements) => [...currentElements, newElement]);
    setSelectedElementId(newElement.id);
  }

  function handleAddImage(file: File) {
    const reader = new FileReader();

    reader.onload = () => {
      const newElement: JournalElement = {
        id: Date.now(),
        type: 'image',
        content: reader.result as string,
        x: 60,
        y: 60,
        width: 220,
        height: 160,
        page: activePage,
      };

      setElements((currentElements) => [...currentElements, newElement]);
      setSelectedElementId(newElement.id);
    };

    reader.readAsDataURL(file);
  }

  function handleUpdateElement(id: number, newContent: string) {
    setElements((currentElements) =>
      currentElements.map((element) => {
        if (element.id === id) {
          return {
            ...element,
            content: newContent,
          };
        }

        return element;
      })
    );
  }

  function handleUpdateElementLayout(
    id: number,
    x: number,
    y: number,
    width: number,
    height: number
  ) {
    setElements((currentElements) =>
      currentElements.map((element) => {
        if (element.id === id) {
          return {
            ...element,
            x,
            y,
            width,
            height,
          };
        }

        return element;
      })
    );
  }

  function handleDeleteElement() {
    if (selectedElementId === null) {
      return;
    }

    setElements((currentElements) =>
      currentElements.filter((element) => element.id !== selectedElementId)
    );

    setSelectedElementId(null);
  }

  function handleResizeElement(width: number, height: number) {
    if (selectedElementId === null) {
      return;
    }

    setElements((currentElements) =>
      currentElements.map((element) => {
        if (element.id !== selectedElementId) {
          return element;
        }

        return {
          ...element,
          width: Math.max(40, width),
          height: Math.max(45, height),
        };
      })
    );
  }

  function goToPreviousPages() {
    const newPage = Math.max(1, currentPage - 2);
    setCurrentPage(newPage);
    setActivePage(newPage);
    setSelectedElementId(null);
  }

  function goToNextPages() {
    const newPage = currentPage + 2;
    setCurrentPage(newPage);
    setActivePage(newPage);
    setSelectedElementId(null);
  }

  const selectedElement = elements.find(
    (element) => element.id === selectedElementId
  );

  const validPages = elements
    .map((element) => element.page ?? 1)
    .filter((page) => Number.isFinite(page));

  const maxPage = validPages.length > 0 ? Math.max(...validPages) : 1;

  return (
    <main className="editor-page">
      <div className="editor-header">
        <section className="mode-switch">
          <Link to={`/journal/${id}/preview`}>Preview</Link>
          <Link to={`/journal/${id}/edit`} className="active">
            Edit
          </Link>
        </section>

        <div className="editor-info">
          <strong>Journal #{id}</strong>
          <span>|</span>
          <span>
            Pagina {activePage} din {maxPage}
          </span>
        </div>
      </div>

      <section className="editor-layout">
        <section className="editor-top">
          {selectedElement ? (
            <PropertiesPanel
              selectedElement={selectedElement}
              onDeleteElement={handleDeleteElement}
              onUpdateElement={handleUpdateElement}
              onResizeElement={handleResizeElement}
              onBackToTools={() => setSelectedElementId(null)}
            />
          ) : (
            <Toolbar onAddText={handleAddText} onAddImage={handleAddImage} />
          )}

          <section className="book-area">
            <Book
              elements={elements}
              leftPage={currentPage}
              rightPage={currentPage + 1}
              activePage={activePage}
              onSetActivePage={setActivePage}
              selectedElementId={selectedElementId}
              onSelectElement={setSelectedElementId}
              onUpdateElement={handleUpdateElement}
              onUpdateElementLayout={handleUpdateElementLayout}
            />

            <div className="page-bottom-navigation">
              <button onClick={goToPreviousPages}>‹</button>

              <button
                className={activePage === currentPage ? 'active-page-number' : ''}
                onClick={() => setActivePage(currentPage)}
              >
                {currentPage}
              </button>

              <button
                className={activePage === currentPage + 1 ? 'active-page-number' : ''}
                onClick={() => setActivePage(currentPage + 1)}
              >
                {currentPage + 1}
              </button>

              <button onClick={goToNextPages}>›</button>
            </div>
          </section>
        </section>
      </section>
    </main>
  );
}

export default EditPage;