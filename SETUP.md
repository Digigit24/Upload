# 🚀 Setup Instructions for Windows

Follow these steps exactly to get the Letterhead Document Composer running on your Windows machine.

## ✅ Prerequisites

- **Node.js** version 14 or higher
- **npm** (comes with Node.js)
- **Git** (if cloning from repository)

---

## 📋 Step-by-Step Installation

### **Step 1: Navigate to Project Directory**

Open PowerShell and navigate to your project:

```powershell
cd E:\Tanmay\letterhead-composer
```

### **Step 2: Clean Previous Installation (If Any)**

If you tried installing before, clean it up:

```powershell
# Remove node_modules folder
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# Remove package-lock.json
Remove-Item -Force package-lock.json -ErrorAction SilentlyContinue
```

### **Step 3: Pull Latest Code (If Using Git)**

```powershell
git pull origin claude/a4-document-layout-014KQ4AdhaknxEse6mjzikwY
```

### **Step 4: Install Dependencies**

Now install all required packages:

```powershell
npm install
```

**Note**: No special flags needed! With React 18, everything installs cleanly.

**Expected output**: You should see "added XXX packages" and "found 0 vulnerabilities" (or minimal warnings).

### **Step 5: Start Development Server**

```powershell
npm run dev
```

**Expected output**:
```
VITE v7.2.4  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### **Step 6: Open in Browser**

Open your web browser and go to:
```
http://localhost:5173/
```

---

## 🎉 You Should See

- A purple gradient background with "Letterhead Document Composer" title
- A document upload area
- A rich text editor with formatting toolbar
- "View Document" button

---

## 🐛 Troubleshooting

### **Error: "Cannot find module..."**

```powershell
# Clean and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

### **Error: "Port 5173 already in use"**

Kill the process using that port:

```powershell
# Find the process
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess

# Kill it (replace XXXX with the PID from above)
Stop-Process -Id XXXX -Force
```

Or use a different port:

```powershell
npm run dev -- --port 3000
```

### **Error: "react_dom_1.default.findDOMNode is not a function"**

Make sure you're using React 18, not React 19:

```powershell
# Check your React version
npm list react

# Should show: react@18.3.1
# If it shows 19.x.x, clean and reinstall:
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

### **Blank Page or White Screen**

1. Open browser console (F12)
2. Check for errors
3. Clear browser cache (Ctrl + Shift + Delete)
4. Restart dev server:

```powershell
# Press Ctrl+C to stop the server
# Then restart:
npm run dev
```

---

## 📦 Installed Packages

The following packages are installed:

**Main Dependencies:**
- react@18.3.1
- react-dom@18.3.1
- react-quill@2.0.0 (Rich text editor)
- jspdf@3.0.4 (PDF generation)
- html2canvas@1.4.1 (HTML to image)
- mammoth@1.11.0 (Word document processing)
- pdfjs-dist@5.4.394 (PDF text extraction)

**Dev Dependencies:**
- vite@7.2.4 (Build tool)
- eslint (Code quality)

---

## 🚀 Build for Production

When you're ready to deploy:

```powershell
# Build the project
npm run build

# The output will be in the 'dist' folder
# You can preview the production build with:
npm run preview
```

---

## 💡 Features

Once running, you can:

1. **Upload Documents**: Upload Word (.docx) or PDF files
2. **Rich Text Editor**: Format text with:
   - Bold, Italic, Underline, Strikethrough
   - Headers (H1-H6)
   - Text colors and backgrounds
   - Lists (numbered and bulleted)
   - Alignment and indentation
   - Links, blockquotes, code blocks

3. **Preview Mode**: See document with letterhead design
   - Download as PDF with letterhead

4. **Print Mode**: Print on pre-printed letterhead
   - Shows margins where letterhead will be
   - No letterhead design (just blank space)

---

## 📞 Need Help?

If you're still having issues:

1. Make sure Node.js is installed: `node --version` (should be v14+)
2. Make sure npm is installed: `npm --version`
3. Check all files are present in the project directory
4. Make sure you're in the correct directory when running commands

---

## ✅ Quick Test Checklist

After installation, verify:

- [ ] Dev server starts without errors
- [ ] Page loads at http://localhost:5173/
- [ ] Rich text editor toolbar is visible
- [ ] Can type in the editor
- [ ] Can format text (bold, italic, etc.)
- [ ] "View Document" button is visible
- [ ] No console errors (press F12 to check)

If all checks pass, you're good to go! 🎉

---

**Made with ❤️ using React 18 + Vite**
