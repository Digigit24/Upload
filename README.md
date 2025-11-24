# 📄 Letterhead Document Composer

A modern React application for creating documents with letterhead design. Upload Word/PDF documents or write text directly, then preview with letterhead design or print with margins for pre-printed letterhead paper.

## ✨ Features

### 📤 Document Upload
- Upload **Word documents** (.docx) - extracts text content
- Upload **PDF documents** (.pdf) - extracts text content
- Drag-and-drop support with visual feedback
- Error handling for unsupported formats

### ✍️ Text Editor
- Write or edit text directly in the browser
- Character and word count
- Clear functionality
- Preserves formatting from uploaded documents

### 📄 A4 Page Layout

#### Preview Mode (With Letterhead)
- Shows complete A4 page with letterhead design
- Header with logo, company name, and contact information
- Footer with copyright and social media
- Professional gradient design
- **Download as PDF** - saves document with letterhead included
- Perfect for final documents and distribution

#### Print Mode (Margins Only)
- Leaves space for physical letterhead at top (120mm) and bottom (60mm)
- NO letterhead design shown
- Visual indicators show where letterhead will be placed
- **Print directly** to pre-printed letterhead paper
- Content has proper margins to avoid overlap

### 🎨 Customizable Letterhead
- Easy to customize company name, logo, and contact details
- Modern gradient design (purple/blue theme)
- Responsive and professional layout

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Upload
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/
```

## 📖 How to Use

### Step 1: Input Text

**Option A: Upload a Document**
1. Click on the upload area
2. Select a Word (.docx) or PDF (.pdf) file
3. Text will be automatically extracted and displayed in the editor

**Option B: Type Directly**
1. Use the text editor to write your content
2. Text will be formatted for A4 pages

### Step 2: View Document

Click the **"View Document"** button to see your content in A4 layout

### Step 3: Choose Mode

**Preview Mode (With Letterhead)**
- Switch to this mode to see how your document looks with letterhead
- Perfect for reviewing the final appearance
- Click **"Download PDF"** to save a copy with letterhead included
- Use this for digital distribution, emails, or archiving

**Print Mode (Margins Only)**
- Switch to this mode to prepare for printing on pre-printed letterhead
- Shows margins where your physical letterhead will be
- Click **"Print"** to print on your pre-printed letterhead paper
- Content is positioned to avoid overlap with physical letterhead

## 🎨 Customizing the Letterhead

### Editing Company Information

Edit `src/components/LetterheadDesign.jsx`:

```jsx
// Header Section
<h1>Your Company Name</h1>
<p>123 Business Street, City, State 12345</p>
<p>Phone: (123) 456-7890 | Email: info@company.com</p>

// Footer Section
<p>www.yourcompany.com | Follow us on social media</p>
```

### Adding Your Logo

Replace the logo placeholder in `LetterheadDesign.jsx`:

```jsx
<div className="logo-placeholder">LOGO</div>
```

With an image:

```jsx
<img src="/path/to/your/logo.png" alt="Company Logo" />
```

### Changing Colors

Edit `src/App.css` to change the gradient colors:

```css
/* Find these lines and change the colors */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Change to your brand colors, for example: */
background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
```

### Adjusting Margins for Print Mode

Edit `src/App.css` to adjust the letterhead spacing:

```css
/* Top margin for your letterhead */
.print-header-space {
  height: 120mm;  /* Adjust this value */
}

/* Bottom margin for your letterhead */
.print-footer-space {
  height: 60mm;   /* Adjust this value */
}
```

Measure your physical letterhead and adjust these values accordingly.

## 🛠️ Built With

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **jsPDF** - PDF generation
- **html2canvas** - HTML to image conversion
- **Mammoth.js** - Word document processing
- **PDF.js** - PDF text extraction

## 📁 Project Structure

```
src/
├── components/
│   ├── DocumentUpload.jsx    # File upload component
│   ├── TextEditor.jsx         # Text editing component
│   ├── A4PageLayout.jsx       # Page layout with modes
│   └── LetterheadDesign.jsx   # Letterhead header/footer
├── utils/
│   └── documentProcessor.js   # Document text extraction
├── App.jsx                    # Main application
├── App.css                    # Application styles
├── index.css                  # Global styles
└── main.jsx                   # React entry point
```

## 💡 Tips

1. **For Digital Documents**: Use Preview Mode and download as PDF
2. **For Printing**: Use Print Mode and print on pre-printed letterhead
3. **Test Your Margins**: Print a test page to ensure content aligns properly with your letterhead
4. **Large Documents**: The app automatically splits content into multiple A4 pages
5. **Formatting**: Text maintains line breaks and spacing from uploaded documents

## 🐛 Troubleshooting

### Upload Issues
- Ensure file is .docx (not .doc) or .pdf format
- Check file is not corrupted
- Try re-saving the document in a compatible format

### Print Alignment Issues
- Adjust the `print-header-space` and `print-footer-space` heights in App.css
- Check your printer's margin settings
- Use print preview to verify alignment before printing

### PDF Download Issues
- Ensure popup blockers are disabled
- Check browser console for errors
- Try a different browser if issues persist

## 📝 License

This project is available for use under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, please open an issue in the repository or contact the development team.

---

**Made with ❤️ using React and Vite**
