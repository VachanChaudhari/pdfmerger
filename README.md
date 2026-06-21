# PDF Tools - Free Online PDF Editor

A production-ready PDF tools website similar to iLovePDF, but entirely browser-based. Process PDFs, images, and documents without uploading to any server. 100% secure, free, and open-source.

## 🌟 Features

### PDF Processing Tools

1. **Merge PDF** - Combine multiple PDFs into one document
2. **Split PDF** - Split PDFs by page range or into separate pages
3. **Rotate PDF** - Rotate pages clockwise/counter-clockwise
4. **Delete Pages** - Remove unwanted pages from PDFs
5. **Extract Pages** - Extract specific pages into new PDFs
6. **Reorder Pages** - Drag and drop page reorganization
7. **JPG to PDF** - Convert images to PDF documents
8. **PDF to JPG** - Convert PDF pages to image files
9. **Add Watermark** - Add text watermarks to PDFs
10. **Add Page Numbers** - Add page numbering with custom formats
11. **Protect PDF** - Encrypt PDFs with password protection
12. **Unlock PDF** - Remove password protection (with password)
13. **Compress PDF** - Reduce file size while maintaining quality

### Website Features

- 📱 **Fully Responsive Design** - Works on desktop, tablet, and mobile
- 🌙 **Dark Mode Support** - Auto-detect system preference or manual toggle
- ⚡ **Lightning Fast** - No server uploads, instant local processing
- 🔒 **100% Secure** - All processing happens in your browser
- 🎯 **SEO Optimized** - Sitemap, robots.txt, meta tags, Open Graph
- 📚 **Complete Documentation** - About, Privacy, Terms, and Contact pages
- 🎨 **Modern UI** - Beautiful, professional design with Tailwind CSS
- ♿ **Accessible** - WCAG compliance and keyboard navigation

## 🛠 Tech Stack

- **Frontend:** React 18, TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **PDF Processing:** pdf-lib, pdfjs-dist
- **File Handling:** react-dropzone, jszip, file-saver
- **Icons:** Lucide React
- **Routing:** React Router v6
- **Deployment:** GitHub Pages

## 📋 Requirements

- Node.js 16+ and npm 7+
- Git (for deployment)

## 🚀 Installation

### 1. Clone or Initialize Repository

```bash
# If starting fresh
cd pdfmerger

# If cloning
git clone <your-repo-url>
cd pdfmerger
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Development Server

```bash
npm run dev
```

The app will open automatically at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## 📦 Project Structure

```
pdfmerger/
├── public/
│   ├── robots.txt          # SEO robots file
│   ├── sitemap.xml         # SEO sitemap
│   └── index.html          # HTML template
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── ToolCard.tsx
│   │   ├── PDFUploader.tsx
│   │   ├── ProgressBar.tsx
│   │   └── Notification.tsx
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   ├── Tools.tsx
│   │   ├── About.tsx
│   │   ├── Privacy.tsx
│   │   ├── Terms.tsx
│   │   ├── Contact.tsx
│   │   └── tools/          # Tool-specific pages
│   │       ├── MergePDF.tsx
│   │       ├── SplitPDF.tsx
│   │       ├── RotatePDF.tsx
│   │       ├── DeletePages.tsx
│   │       ├── ExtractPages.tsx
│   │       ├── ReorderPages.tsx
│   │       ├── JPGtoPDF.tsx
│   │       ├── PDFtoJPG.tsx
│   │       ├── AddWatermark.tsx
│   │       ├── AddPageNumbers.tsx
│   │       ├── ProtectPDF.tsx
│   │       ├── UnlockPDF.tsx
│   │       └── CompressPDF.tsx
│   ├── utils/              # Utility functions
│   │   ├── pdfUtils.ts     # PDF processing functions
│   │   ├── validation.ts   # Input validation
│   │   └── constants.ts    # App constants
│   ├── types/              # TypeScript types
│   │   └── index.ts
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # React entry point
│   └── index.css           # Global styles
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions CI/CD
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── .eslintrc.cjs           # ESLint configuration
├── package.json            # Dependencies
└── README.md               # This file
```

## 🔧 Available Commands

```bash
# Start development server with hot reload
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint TypeScript/React code
npm run lint

# Format code with Prettier
npm run format

# Deploy to GitHub Pages
npm run deploy
```

## 🌐 GitHub Pages Deployment

### Prerequisites

1. GitHub account with a repository
2. GitHub CLI installed (`gh`) - [Installation Guide](https://cli.github.com/)

### Deployment Steps

#### 1. Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: PDF Tools application"
```

#### 2. Create GitHub Repository

Create a new repository on GitHub named `pdfmerger` (or any name you prefer).

#### 3. Connect Remote Repository

```bash
git remote add origin https://github.com/yourusername/pdfmerger.git
git branch -M main
git push -u origin main
```

#### 4. Configure GitHub Pages

```bash
git push --all
```

#### 5. Enable GitHub Pages in Repository Settings

1. Go to your repository on GitHub
2. Settings → Pages
3. Select `Deploy from a branch`
4. Choose `gh-pages` branch (will be created automatically)
5. Click Save

#### 6. Deploy

Option A: Manual Deployment
```bash
npm run build
npm run deploy
```

Option B: Automatic Deployment via GitHub Actions

The repository includes `.github/workflows/deploy.yml` for automatic deployment. Every push to `main` branch will automatically:
1. Install dependencies
2. Run type checking
3. Build the project
4. Deploy to GitHub Pages

### Verify Deployment

Your site will be available at: `https://yourusername.github.io/pdfmerger/`

**Note:** Update the following files with your actual URL:
- `public/sitemap.xml` - Replace `yourusername.github.io/pdfmerger`
- `public/robots.txt` - Update sitemap URL
- `vite.config.ts` - The `base` option is already set to `/pdfmerger/`

## 🔐 Security & Privacy

- **Zero Data Collection** - No files are uploaded to servers
- **Local Processing** - All PDF operations happen in your browser
- **No Tracking** - No analytics or user tracking
- **No Ads** - Completely ad-free
- **Open Source** - Code is transparent and auditable

## 🎨 Customization

### Change Primary Color

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Change these values to your preferred color
        600: '#your-color-code',
        700: '#your-darker-color-code',
      }
    }
  }
}
```

### Update Logo/Branding

1. Replace company name in `src/components/Header.tsx`
2. Update favicon in `public/` folder
3. Modify meta tags in `public/index.html`

### Change GitHub Pages URL

If deploying to a different URL:
1. Update `base` in `vite.config.ts`
2. Update `sitemap.xml` and `robots.txt` URLs

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### PDF Processing Errors
- Ensure PDF file is not corrupted
- Check file size (max 100MB)
- Try a different PDF file to isolate the issue

### Deployment Issues
```bash
# Check GitHub Actions logs
# Go to: Settings → Actions → All workflows

# Manual deployment
npm run build
gh-pages -d dist
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For issues, feature requests, or questions:

1. Check existing [GitHub Issues](https://github.com/yourusername/pdfmerger/issues)
2. Open a new issue with detailed description
3. Use the Contact page on the website

## 🙏 Acknowledgments

- [pdf-lib](https://pdfkit.org/) - PDF manipulation
- [PDF.js](https://mozilla.github.io/pdf.js/) - PDF rendering
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [React](https://react.dev/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool

## 📈 Roadmap

- [ ] Batch processing multiple files
- [ ] PDF form filling
- [ ] Signature support
- [ ] Advanced compression options
- [ ] PDF annotation tools
- [ ] Document OCR
- [ ] Cloud sync (optional)
- [ ] Progressive Web App (PWA)

---

**Made with ❤️ by PDF Tools Team**

For more information, visit the [website](https://yourusername.github.io/pdfmerger/)
