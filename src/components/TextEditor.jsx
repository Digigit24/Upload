import { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const TextEditor = ({ initialText = '', onTextChange }) => {
  const [text, setText] = useState(initialText);

  useEffect(() => {
    setText(initialText);
  }, [initialText]);

  const handleChange = (content, delta, source, editor) => {
    setText(content);
    onTextChange(content);
  };

  const handleClear = () => {
    setText('');
    onTextChange('');
  };

  // Get plain text for character and word count
  const getPlainText = () => {
    const temp = document.createElement('div');
    temp.innerHTML = text;
    return temp.textContent || temp.innerText || '';
  };

  const plainText = getPlainText();
  const characterCount = plainText.length;
  const wordCount = plainText.trim() ? plainText.trim().split(/\s+/).length : 0;

  // Toolbar configuration
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'script': 'sub'}, { 'script': 'super' }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['blockquote', 'code-block'],
      ['link'],
      ['clean']
    ]
  };

  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet',
    'indent',
    'align',
    'blockquote', 'code-block',
    'link'
  ];

  return (
    <div className="text-editor">
      <div className="editor-header">
        <h2>Rich Text Editor</h2>
        <button onClick={handleClear} className="clear-button">
          Clear
        </button>
      </div>
      <div className="editor-container-quill">
        <ReactQuill
          theme="snow"
          value={text}
          onChange={handleChange}
          modules={modules}
          formats={formats}
          placeholder="Type or paste your text here, or upload a document above..."
          className="quill-editor"
        />
      </div>
      <div className="editor-info">
        <span>Characters: {characterCount}</span>
        <span>Words: {wordCount}</span>
      </div>
    </div>
  );
};

export default TextEditor;
