import { useRef } from 'react';
import LetterheadDesign from './LetterheadDesign';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const A4PageLayout = ({ content, mode = 'preview' }) => {
  const pageRef = useRef(null);

  // A4 dimensions in mm
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;

  // Split HTML content into pages based on approximate height
  const splitContentIntoPages = (htmlContent) => {
    if (!htmlContent || htmlContent.trim() === '' || htmlContent === '<p><br></p>') {
      return [''];
    }

    // For now, we'll use a simple approach: split by HTML length
    // In a production app, you might want more sophisticated pagination
    const MAX_HTML_LENGTH = 3000; // Approximate HTML chars per page

    if (htmlContent.length <= MAX_HTML_LENGTH) {
      return [htmlContent];
    }

    // Simple splitting by paragraphs
    const pages = [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    const elements = Array.from(doc.body.children);

    let currentPageHTML = '';

    for (const element of elements) {
      const elementHTML = element.outerHTML;

      if ((currentPageHTML + elementHTML).length > MAX_HTML_LENGTH && currentPageHTML.length > 0) {
        pages.push(currentPageHTML);
        currentPageHTML = elementHTML;
      } else {
        currentPageHTML += elementHTML;
      }
    }

    if (currentPageHTML) {
      pages.push(currentPageHTML);
    }

    return pages.length > 0 ? pages : [''];
  };

  const pages = splitContentIntoPages(content);

  const handleDownload = async () => {
    if (!pageRef.current) return;

    try {
      const pages = pageRef.current.querySelectorAll('.a4-page');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];

        // Convert the page to canvas
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
        });

        const imgData = canvas.toDataURL('image/png');

        if (i > 0) {
          pdf.addPage();
        }

        // Add image to PDF
        pdf.addImage(imgData, 'PNG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM);
      }

      pdf.save('document-with-letterhead.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="a4-layout-container">
      <div className="layout-controls">
        <div className="mode-switch">
          <span className={`mode-label ${mode === 'preview' ? 'active' : ''}`}>
            {mode === 'preview' ? '📄 Preview Mode (With Letterhead)' : '🖨️ Print Mode (Margins Only)'}
          </span>
        </div>
        {mode === 'preview' && (
          <button onClick={handleDownload} className="download-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download PDF
          </button>
        )}
        {mode === 'print' && (
          <button onClick={handlePrint} className="print-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print
          </button>
        )}
      </div>

      <div ref={pageRef} className="pages-container">
        {pages.map((pageContent, index) => (
          <div key={index} className={`a4-page ${mode}`}>
            {mode === 'preview' && <LetterheadDesign position="header" />}

            {mode === 'print' && <div className="print-header-space"></div>}

            <div className="page-content">
              <div
                className="content-html"
                dangerouslySetInnerHTML={{ __html: pageContent }}
              />
            </div>

            {mode === 'print' && <div className="print-footer-space"></div>}

            {mode === 'preview' && <LetterheadDesign position="footer" />}

            <div className="page-number">Page {index + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default A4PageLayout;
