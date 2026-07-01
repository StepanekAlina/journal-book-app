import type { JournalElement } from '../../types/JournalElement';
import './Book.css';

type Props = {
  elements: JournalElement[];
  leftPage: number;
  rightPage: number;
  activePage: number;
  onSetActivePage: (page: number) => void;
  selectedElementId: number | null;
  onSelectElement: (id: number) => void;
  onUpdateElement: (id: number, newContent: string) => void;
  onUpdateElementLayout: (
    id: number,
    x: number,
    y: number,
    width: number,
    height: number
  ) => void;
};

function Book({
  elements,
  leftPage,
  rightPage,
  selectedElementId,
  activePage,
  onSetActivePage,
  onSelectElement,
  onUpdateElement,
  onUpdateElementLayout,
}: Props) {
  function handleDragStart(
    event: React.MouseEvent<HTMLDivElement>,
    element: JournalElement
  ) {
    event.preventDefault();
    onSelectElement(element.id);

    const parent = event.currentTarget.closest('.editable-page') as HTMLDivElement | null;

    if (!parent) return;

    const startMouseX = event.clientX;
    const startMouseY = event.clientY;
    const startX = element.x;
    const startY = element.y;

    const maxX = parent.clientWidth - element.width;
    const maxY = parent.clientHeight - element.height;

    function handleMouseMove(moveEvent: MouseEvent) {
      const deltaX = moveEvent.clientX - startMouseX;
      const deltaY = moveEvent.clientY - startMouseY;

      const newX = Math.min(Math.max(0, startX + deltaX), maxX);
      const newY = Math.min(Math.max(0, startY + deltaY), maxY);

      onUpdateElementLayout(element.id, newX, newY, element.width, element.height);
    }

    function handleMouseUp() {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }

  function handleResizeStart(
    event: React.MouseEvent<HTMLDivElement>,
    element: JournalElement
  ) {
    event.preventDefault();
    event.stopPropagation();
    onSelectElement(element.id);

    const parent = event.currentTarget.closest('.editable-page') as HTMLDivElement | null;

    if (!parent) return;

    const startMouseX = event.clientX;
    const startMouseY = event.clientY;
    const startWidth = element.width;
    const startHeight = element.height;

    const maxWidth = parent.clientWidth - element.x;
    const maxHeight = parent.clientHeight - element.y;

    function handleMouseMove(moveEvent: MouseEvent) {
      const deltaX = moveEvent.clientX - startMouseX;
      const deltaY = moveEvent.clientY - startMouseY;

      const newWidth = Math.min(Math.max(40, startWidth + deltaX), maxWidth);
      const newHeight = Math.min(Math.max(45, startHeight + deltaY), maxHeight);

      onUpdateElementLayout(element.id, element.x, element.y, newWidth, newHeight);
    }

    function handleMouseUp() {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }

  const leftElements = elements.filter((element) => element.page === leftPage);
  const rightElements = elements.filter((element) => element.page === rightPage);

  function renderElement(element: JournalElement) {
    return (
      <div
        key={element.id}
        className={
          element.id === selectedElementId
            ? 'element-box selected'
            : 'element-box'
        }
        style={{
          left: element.x,
          top: element.y,
          width: element.width,
          height: element.height,
        }}
        onClick={() => onSelectElement(element.id)}
      >
        {element.id === selectedElementId && (
          <div
            className="drag-handle"
            onMouseDown={(event) => handleDragStart(event, element)}
          >
            Drag
          </div>
        )}

        {element.type === 'text' && (
          <textarea
            className={
              element.id === selectedElementId
                ? 'journal-element with-handle'
                : 'journal-element'
            }
            value={element.content}
            onChange={(event) =>
              onUpdateElement(element.id, event.target.value)
            }
          />
        )}

        {element.type === 'image' && (
          <img
            className={
              element.id === selectedElementId
                ? 'journal-image with-handle'
                : 'journal-image'
            }
            src={element.content}
            alt="Journal"
            draggable={false}
          />
        )}

        {element.id === selectedElementId && (
          <div
            className="resize-handle"
            onMouseDown={(event) => handleResizeStart(event, element)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="book">
      <div
        className={
          activePage === leftPage
            ? 'book-page left-page active-book-page'
            : 'book-page left-page'
        }
        onClick={() => onSetActivePage(leftPage)}
      >
        <div className="editable-page">
          {leftElements.map(renderElement)}
        </div>
      </div>

      <div className="book-spine" />

      <div
        className={
          activePage === rightPage
            ? 'book-page right-page active-book-page'
            : 'book-page right-page'
        }
        onClick={() => onSetActivePage(rightPage)}
      >
        <div className="editable-page">
          {rightElements.map(renderElement)}
        </div>
      </div>
    </div>
  );
}

export default Book;