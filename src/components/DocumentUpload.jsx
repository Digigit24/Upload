import { useState } from 'react';
import { processDocument } from '../utils/documentProcessor';

const DocumentUpload = ({ onTextExtracted }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const extractedText = await processDocument(file);
      onTextExtracted(extractedText);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      event.target.value = ''; // Reset input
    }
  };

  return (
    <div className="document-upload">
      <h2>Upload Document</h2>
      <div className="upload-container">
        <label htmlFor="file-upload" className="upload-label">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <span>{uploading ? 'Processing...' : 'Choose PDF or Word Document'}</span>
        </label>
        <input
          id="file-upload"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileUpload}
          disabled={uploading}
          style={{ display: 'none' }}
        />
      </div>
      {error && <div className="error-message">{error}</div>}
      <p className="upload-info">Supported formats: PDF, DOCX</p>
    </div>
  );
};

export default DocumentUpload;
