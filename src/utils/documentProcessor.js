import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js worker
// Vite will automatically resolve this from node_modules
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

/**
 * Extract HTML from a Word document (.docx)
 */
export const extractTextFromWord = async (file) => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    // Extract as HTML to preserve formatting
    const result = await mammoth.convertToHtml({ arrayBuffer });
    return result.value;
  } catch (error) {
    console.error('Error extracting text from Word document:', error);
    throw new Error('Failed to extract text from Word document');
  }
};

/**
 * Extract HTML from a PDF document
 */
export const extractTextFromPDF = async (file) => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let htmlParagraphs = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');

      if (pageText.trim()) {
        // Split by line breaks and create paragraphs
        const lines = pageText.split(/\n+/);
        lines.forEach(line => {
          if (line.trim()) {
            htmlParagraphs.push(`<p>${line.trim()}</p>`);
          }
        });
      }
    }

    const htmlContent = htmlParagraphs.join('');

    // Check if PDF contains any extractable text
    if (!htmlContent || htmlContent.length === 0) {
      throw new Error('PDF contains no extractable text. It may be a scanned image or an empty document.');
    }

    return htmlContent;
  } catch (error) {
    console.error('Error extracting text from PDF:', error);

    // Provide more specific error messages
    if (error.message.includes('Invalid PDF structure')) {
      throw new Error('Invalid PDF file. The file may be corrupted or not a valid PDF.');
    } else if (error.message.includes('no extractable text')) {
      throw error; // Re-throw our custom message
    } else if (error.name === 'InvalidPDFException') {
      throw new Error('Invalid or corrupted PDF file. Please try another file.');
    } else if (error.message.includes('Password')) {
      throw new Error('PDF is password protected. Please use an unprotected PDF.');
    } else {
      throw new Error(`Failed to extract text from PDF: ${error.message || 'Unknown error'}`);
    }
  }
};

/**
 * Process uploaded document based on file type
 */
export const processDocument = async (file) => {
  const fileType = file.type;
  const fileName = file.name.toLowerCase();

  if (fileType === 'application/pdf' || fileName.endsWith('.pdf')) {
    return await extractTextFromPDF(file);
  } else if (
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileName.endsWith('.docx')
  ) {
    return await extractTextFromWord(file);
  } else if (fileType === 'application/msword' || fileName.endsWith('.doc')) {
    throw new Error('Old .doc format is not supported. Please use .docx format.');
  } else {
    throw new Error('Unsupported file format. Please upload PDF or Word documents.');
  }
};
