import { useState } from 'react';

function App() {
  const [search, setSearch] = useState('');

  const documents = [
    'FSD-Node.pdf',
    'React-Notes.pdf',
    'JavaScript-Notes.pdf'
  ];

  const filteredDocuments = documents.filter((file) =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="portal-container">
      <h2>FSD Notes Portal</h2>
      <p className="subtitle">Search and download course PDF notes</p>
      <input
        className="search-input"
        type="text"
        placeholder="Search notes"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="notes-list">
        {filteredDocuments.length === 0 ? (
          <p className="empty-state">No matching notes found.</p>
        ) : (
          filteredDocuments.map((file) => (
            <div className="note-item" key={file}>
              <span className="note-name">{file}</span>
              <a
                className="download-btn"
                href={`http://localhost:5000/files/${encodeURIComponent(file)}`}
              >
                Download
              </a>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
