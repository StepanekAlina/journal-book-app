import type { JournalElement } from '../../types/JournalElement';
import './PropertiesPanel.css';

type Props = {
  selectedElement: JournalElement | undefined;
  onDeleteElement: () => void;
  onUpdateElement: (id: number, content: string) => void;
  onResizeElement: (width: number, height: number) => void;
  onBackToTools: () => void;
};

function PropertiesPanel({
  selectedElement,
  onDeleteElement,
  onUpdateElement,
  onResizeElement,
  onBackToTools,
}: Props) {
  return (
    <aside className="properties-panel">
      <button className="back-to-tools-button" onClick={onBackToTools}>
        ← Tools
      </button>

      <h3>Properties</h3>

      {!selectedElement && <p>Selecteaza un element ca sa il editezi.</p>}

      {selectedElement && (
        <div className="properties-content">
          <label>
            Content
            <textarea
              className="properties-textarea"
              value={selectedElement.content}
              onChange={(event) =>
                onUpdateElement(selectedElement.id, event.target.value)
              }
            />
          </label>

          <label>
            Width
            <input
              type="number"
              value={selectedElement.width}
              onChange={(event) =>
                onResizeElement(Number(event.target.value), selectedElement.height)
              }
            />
          </label>

          <label>
            Height
            <input
              type="number"
              value={selectedElement.height}
              onChange={(event) =>
                onResizeElement(selectedElement.width, Number(event.target.value))
              }
            />
          </label>

          <button className="delete-button" onClick={onDeleteElement}>
            Delete Element
          </button>
        </div>
      )}
    </aside>
  );
}

export default PropertiesPanel;