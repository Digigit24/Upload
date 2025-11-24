import { useState, useEffect } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import LexicalErrorBoundary from '@lexical/react/LexicalErrorBoundary';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { CodeNode } from '@lexical/code';
import { LinkNode } from '@lexical/link';
import { $getRoot, $insertNodes } from 'lexical';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import ToolbarPlugin from './ToolbarPlugin';
import { $generateHtmlFromNodes } from '@lexical/html';

// Plugin to set initial content
function InitialContentPlugin({ initialHtml }) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (initialHtml && initialHtml.trim()) {
      editor.update(() => {
        const root = $getRoot();
        root.clear();
        // Parse HTML and insert
        const parser = new DOMParser();
        const doc = parser.parseFromString(initialHtml, 'text/html');
        const textContent = doc.body.textContent || doc.body.innerText || '';

        // For now, just insert as plain text (you could enhance this to preserve formatting)
        const paragraphs = textContent.split('\n').filter(p => p.trim());
        paragraphs.forEach(p => {
          const paragraph = $getRoot().getLastChild();
          if (paragraph) {
            paragraph.append(document.createTextNode(p));
          }
        });
      });
    }
  }, [editor, initialHtml]);

  return null;
}

const TextEditor = ({ initialText = '', onTextChange }) => {
  const [characterCount, setCharacterCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);

  const initialConfig = {
    namespace: 'LetterheadEditor',
    theme: {
      paragraph: 'editor-paragraph',
      quote: 'editor-quote',
      heading: {
        h1: 'editor-heading-h1',
        h2: 'editor-heading-h2',
        h3: 'editor-heading-h3',
        h4: 'editor-heading-h4',
        h5: 'editor-heading-h5',
        h6: 'editor-heading-h6',
      },
      list: {
        nested: {
          listitem: 'editor-nested-listitem',
        },
        ol: 'editor-list-ol',
        ul: 'editor-list-ul',
        listitem: 'editor-listitem',
      },
      link: 'editor-link',
      text: {
        bold: 'editor-text-bold',
        italic: 'editor-text-italic',
        underline: 'editor-text-underline',
        strikethrough: 'editor-text-strikethrough',
        code: 'editor-text-code',
      },
      code: 'editor-code',
    },
    onError: (error) => {
      console.error('Lexical Error:', error);
    },
    nodes: [
      HeadingNode,
      QuoteNode,
      ListNode,
      ListItemNode,
      CodeNode,
      LinkNode,
    ],
  };

  const onChange = (editorState, editor) => {
    editorState.read(() => {
      // Get HTML content
      const htmlString = $generateHtmlFromNodes(editor, null);
      onTextChange(htmlString);

      // Get plain text for counts
      const root = $getRoot();
      const textContent = root.getTextContent();
      setCharacterCount(textContent.length);
      setWordCount(textContent.trim() ? textContent.trim().split(/\s+/).length : 0);
    });
  };

  const handleClear = () => {
    onTextChange('');
    setCharacterCount(0);
    setWordCount(0);
  };

  return (
    <div className="text-editor">
      <div className="editor-header">
        <h2>Rich Text Editor</h2>
        <button onClick={handleClear} className="clear-button">
          Clear
        </button>
      </div>
      <div className="editor-container-lexical">
        <LexicalComposer initialConfig={initialConfig}>
          <div className="editor-wrapper">
            <ToolbarPlugin />
            <div className="editor-inner">
              <RichTextPlugin
                contentEditable={
                  <ContentEditable className="editor-input" />
                }
                placeholder={
                  <div className="editor-placeholder">
                    Type or paste your text here, or upload a document above...
                  </div>
                }
                ErrorBoundary={LexicalErrorBoundary}
              />
              <HistoryPlugin />
              <OnChangePlugin onChange={onChange} />
              <InitialContentPlugin initialHtml={initialText} />
            </div>
          </div>
        </LexicalComposer>
      </div>
      <div className="editor-info">
        <span>Characters: {characterCount}</span>
        <span>Words: {wordCount}</span>
      </div>
    </div>
  );
};

export default TextEditor;
