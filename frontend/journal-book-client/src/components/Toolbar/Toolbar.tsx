import './Toolbar.css';

type Props = {
  onAddText: () => void;
  onAddImage: (file: File) => void;
};

function Toolbar({ onAddText, onAddImage }: Props) {
  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    onAddImage(file);
    event.target.value = '';
  }

  return (
    <aside className="toolbar">
      <h3>Tools</h3>

      <button onClick={onAddText}>Text</button>

      <label className="image-upload-button">
        Imagine
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          hidden
        />
      </label>

      <button>Data</button>
      <button>Notita</button>
      <button>Sticker</button>
    </aside>
  );
}

export default Toolbar;