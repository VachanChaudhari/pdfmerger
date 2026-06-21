import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tools from './pages/Tools';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import MergePDF from './pages/tools/MergePDF';
import SplitPDF from './pages/tools/SplitPDF';
import RotatePDF from './pages/tools/RotatePDF';
import DeletePages from './pages/tools/DeletePages';
import ExtractPages from './pages/tools/ExtractPages';
import ReorderPages from './pages/tools/ReorderPages';
import JPGtoPDF from './pages/tools/JPGtoPDF';
import PDFtoJPG from './pages/tools/PDFtoJPG';
import AddWatermark from './pages/tools/AddWatermark';
import AddPageNumbers from './pages/tools/AddPageNumbers';
import ProtectPDF from './pages/tools/ProtectPDF';
import UnlockPDF from './pages/tools/UnlockPDF';
import CompressPDF from './pages/tools/CompressPDF';

const App: React.FC = () => {
  return (
    <Router basename="/pdfmerger">
      <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/merge" element={<MergePDF />} />
            <Route path="/split" element={<SplitPDF />} />
            <Route path="/rotate" element={<RotatePDF />} />
            <Route path="/delete-pages" element={<DeletePages />} />
            <Route path="/extract-pages" element={<ExtractPages />} />
            <Route path="/reorder" element={<ReorderPages />} />
            <Route path="/jpg-to-pdf" element={<JPGtoPDF />} />
            <Route path="/pdf-to-jpg" element={<PDFtoJPG />} />
            <Route path="/watermark" element={<AddWatermark />} />
            <Route path="/page-numbers" element={<AddPageNumbers />} />
            <Route path="/protect" element={<ProtectPDF />} />
            <Route path="/unlock" element={<UnlockPDF />} />
            <Route path="/compress" element={<CompressPDF />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
