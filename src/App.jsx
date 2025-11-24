import { useState } from 'react';
import DocumentUpload from './components/DocumentUpload';
import TextEditor from './components/TextEditor';
import A4PageLayout from './components/A4PageLayout';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('preview'); // 'preview' or 'print'
  const [showPreview, setShowPreview] = useState(false);

  const handleTextExtracted = (extractedText) => {
    setText(extractedText);
  };

  const handleTextChange = (newText) => {
    setText(newText);
  };

  const handlePreview = () => {
    if (!text.trim()) {
      alert('Please enter or upload some text first!');
      return;
    }
    setShowPreview(true);
  };

  const handleBackToEditor = () => {
    setShowPreview(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📄 Letterhead Document Composer</h1>
        <p>Upload documents or write text, then preview with letterhead or print with margins</p>
      </header>

      {!showPreview ? (
        <div className="editor-section">
          <div className="editor-container">
            <DocumentUpload onTextExtracted={handleTextExtracted} />
            <TextEditor initialText={text} onTextChange={handleTextChange} />
            <div className="action-buttons">
              <button onClick={handlePreview} className="preview-action-button">
                View Document
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="preview-section">
          <div className="preview-header">
            <button onClick={handleBackToEditor} className="back-button">
              ← Back to Editor
            </button>
            <div className="mode-selector">
              <button
                className={`mode-button ${mode === 'preview' ? 'active' : ''}`}
                onClick={() => setMode('preview')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Preview (With Letterhead)
              </button>
              <button
                className={`mode-button ${mode === 'print' ? 'active' : ''}`}
                onClick={() => setMode('print')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 6 2 18 2 18 9" />
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
                Print (Margins Only)
              </button>
            </div>
          </div>
          <A4PageLayout content={text} mode={mode} />
        </div>
      )}
    </div>
  );
}

export default App;
