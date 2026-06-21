import React, { useState } from 'react';
import { Download, Trash2, ChevronDown } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { splitPDFByPages, splitPDFAll, getPDFPageCount } from '../../utils/pdfUtils';
import { validatePageRange, formatFileSize } from '../../utils/validation';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const SplitPDF: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [splitMode, setSplitMode] = useState<'range' | 'all'>('range');
  const [pageRange, setPageRange] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlobs, setResultBlobs] = useState<Blob[]>([]);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = async (newFiles: File[]) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setError('');
    setResultBlobs([]);
    setPageRange('');

    try {
      const count = await getPDFPageCount(selectedFile);
      setPageCount(count);
    } catch (err) {
      setError('Failed to read PDF');
    }
  };

  const handleSplit = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      let blobs: Blob[] = [];

      if (splitMode === 'all') {
        const results = await splitPDFAll(file);
        blobs = results.map((data) => new Blob([data], { type: 'application/pdf' }));
      } else {
        const validation = validatePageRange(pageRange, pageCount);
        if (!validation.valid) {
          setError(validation.error);
          setIsProcessing(false);
          return;
        }

        const pages = validation.pages!;
        const indices = pages.map((p) => p - 1);
        const result = await splitPDFByPages(file, indices);
        blobs = [new Blob([result], { type: 'application/pdf' })];
      }

      setResultBlobs(blobs);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to split PDF'
      );
      setProgress(0);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = async () => {
    if (resultBlobs.length === 0) return;

    if (resultBlobs.length === 1) {
      const url = URL.createObjectURL(resultBlobs[0]);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'split.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      const zip = new JSZip();
      resultBlobs.forEach((blob, index) => {
        zip.file(`page_${index + 1}.pdf`, blob);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      saveAs(zipBlob, 'split_pages.zip');
    }
  };

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Split PDF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Split PDF by page range or into separate pages
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 space-y-8">
          <PDFUploader onFiles={handleFilesAdded} multiple={false} />

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-lg text-red-800 dark:text-red-200">
              {error}
            </div>
          )}

          {file && (
            <div>
              <p className="font-medium text-gray-900 dark:text-white mb-4">
                {file.name} ({pageCount} pages)
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Split Mode
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="splitMode"
                      value="range"
                      checked={splitMode === 'range'}
                      onChange={() => setSplitMode('range')}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      Split by Page Range
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="splitMode"
                      value="all"
                      checked={splitMode === 'all'}
                      onChange={() => setSplitMode('all')}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      Split All Pages (as separate PDFs)
                    </span>
                  </label>
                </div>
              </div>

              {splitMode === 'range' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Page Range (e.g., 1-3, 5, 7-9)
                  </label>
                  <input
                    type="text"
                    value={pageRange}
                    onChange={(e) => setPageRange(e.target.value)}
                    placeholder="1-3, 5, 7-9"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Total pages available: 1-{pageCount}
                  </p>
                </div>
              )}

              {isProcessing && (
                <div className="mb-6">
                  <ProgressBar progress={progress} label="Processing..." />
                </div>
              )}

              <button
                onClick={handleSplit}
                disabled={isProcessing || (splitMode === 'range' && !pageRange.trim())}
                className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {isProcessing ? 'Splitting...' : 'Split PDF'}
              </button>
            </div>
          )}

          {resultBlobs.length > 0 && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ PDF split successfully! ({resultBlobs.length} file{resultBlobs.length > 1 ? 's' : ''})
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download {resultBlobs.length > 1 ? 'ZIP' : 'PDF'}
              </button>

              <button
                onClick={() => {
                  setResultBlobs([]);
                  setFile(null);
                  setPageRange('');
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Split Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default SplitPDF;
