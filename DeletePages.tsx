import React, { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { deletePages, getPDFPageCount } from '../../utils/pdfUtils';
import { validatePageRange, formatFileSize } from '../../utils/validation';

const DeletePages: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pagesToDelete, setPagesToDele] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = async (newFiles: File[]) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setError('');
    setResultBlob(null);
    setPagesToDele('');

    try {
      const count = await getPDFPageCount(selectedFile);
      setPageCount(count);
    } catch (err) {
      setError('Failed to read PDF');
    }
  };

  const handleDelete = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    if (!pagesToDelete.trim()) {
      setError('Please specify pages to delete');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const validation = validatePageRange(pagesToDelete, pageCount);
      if (!validation.valid) {
        setError(validation.error);
        setIsProcessing(false);
        return;
      }

      const indices = validation.pages!.map((p) => p - 1);
      const result = await deletePages(file, indices);
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to delete pages'
      );
      setProgress(0);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultBlob) return;

    const url = URL.createObjectURL(resultBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deleted.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Delete Pages
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Remove unwanted pages from your PDF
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
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pages to Delete (e.g., 1-3, 5, 7-9)
                </label>
                <input
                  type="text"
                  value={pagesToDelete}
                  onChange={(e) => setPagesToDele(e.target.value)}
                  placeholder="1-3, 5, 7-9"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Total pages available: 1-{pageCount}
                </p>
              </div>

              {isProcessing && (
                <div className="mb-6">
                  <ProgressBar progress={progress} label="Processing..." />
                </div>
              )}

              <button
                onClick={handleDelete}
                disabled={isProcessing || !pagesToDelete.trim()}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                {isProcessing ? 'Deleting...' : 'Delete Pages'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ Pages deleted successfully! ({formatFileSize(resultBlob.size)})
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>

              <button
                onClick={() => {
                  setResultBlob(null);
                  setFile(null);
                  setPagesToDele('');
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Delete From Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default DeletePages;
