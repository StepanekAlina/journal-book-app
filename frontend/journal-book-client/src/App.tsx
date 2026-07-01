import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EditPage from './pages/EditPage';
import PreviewPage from './pages/PreviewPage';

function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/">Home</Link>
        {/* <Link to="/edit">Edit</Link>
        <Link to="/preview">Preview</Link> */}
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/journal/:id/edit" element={<EditPage />} />
        <Route path="/journal/:id/preview" element={<PreviewPage />} />
      </Routes>
    </div>
  );
}

export default App;