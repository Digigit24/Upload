import { useState, useEffect } from 'react';

const TextEditor = ({ initialText = '', onTextChange }) => {
  const [text, setText] = useState(initialText);

  useEffect(() => {
    setText(initialText);
  }, [initialText]);

  const handleChange = (event) => {
    const newText = event.target.value;
    setText(newText);
    onTextChange(newText);
  };

  const handleClear = () => {
    setText('');
    onTextChange('');
  };

  return (
    <div className="text-editor">
      <div className="editor-header">
        <h2>Text Editor</h2>
        <button onClick={handleClear} className="clear-button">
          Clear
        </button>
      </div>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type or paste your text here, or upload a document above..."
        className="editor-textarea"
      />
      <div className="editor-info">
        <span>Characters: {text.length}</span>
        <span>Words: {text.trim() ? text.trim().split(/\s+/).length : 0}</span>
      </div>
    </div>
  );
};

export default TextEditor;
