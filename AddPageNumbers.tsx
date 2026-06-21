import React, { useState } from 'react';
import { Download } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { addPageNumbers } from '../../utils/pdfUtils';
import { formatFileSize } from '../../utils/validation';

const AddPageNumbers: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [position, setPosition] = useState<'bottom' | 'top' | 'bottom-right' | 'top-right'>('bottom');
  const [startPage, setStartPage] = useState(1);
  const [format, setFormat] = useState('{page}');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = (newFiles: File[]) => {
    setFile(newFiles[0]);
    setError('');
    setResultBlob(null);
  };

  const handleAddPageNumbers = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const result = await addPageNumbers(file, position, startPage, format);
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to add page numbers'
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
    link.download = 'numbered.pdf';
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
            Add Page Numbers
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Add page numbering to your PDF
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
              <p className="font-medium text-gray-900 dark:text-white mb-6">
                {file.name}
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Position
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                      <input
                        type="radio"
                        name="position"
                        value="bottom"
                        checked={position === 'bottom'}
                        onChange={() => setPosition('bottom')}
                        className="w-4 h-4"
                      />
                      <span className="text-gray-900 dark:text-white font-medium">
                        Bottom Center
                      </span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                      <input
                        type="radio"
                        name="position"
                        value="top"
                        checked={position === 'top'}
                        onChange={() => setPosition('top')}
                        className="w-4 h-4"
                      />
                      <span className="text-gray-900 dark:text-white font-medium">
                        Top Center
                      </span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                      <input
                        type="radio"
                        name="position"
                        value="bottom-right"
                        checked={position === 'bottom-right'}
                        onChange={() => setPosition('bottom-right')}
                        className="w-4 h-4"
                      />
                      <span className="text-gray-900 dark:text-white font-medium">
                        Bottom Right
                      </span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                      <input
                        type="radio"
                        name="position"
                        value="top-right"
                        checked={position === 'top-right'}
                        onChange={() => setPosition('top-right')}
                        className="w-4 h-4"
                      />
                      <span className="text-gray-900 dark:text-white font-medium">
                        Top Right
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Page Number
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={startPage}
                    onChange={(e) => setStartPage(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Format
                  </label>
                  <input
                    type="text"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="{page}"
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Use {'{page}'} as placeholder for page number
                  </p>
                </div>
              </div>

              {isProcessing && (
                <div className="mt-6">
                  <ProgressBar progress={progress} label="Processing..." />
                </div>
              )}

              <button
                onClick={handleAddPageNumbers}
                disabled={isProcessing}
                className="w-full mt-6 bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {isProcessing ? 'Adding...' : 'Add Page Numbers'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ Page numbers added successfully! ({formatFileSize(resultBlob.size)})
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
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Add to Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default AddPageNumbers;
