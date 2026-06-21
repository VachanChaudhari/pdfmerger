import React, { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { convertImagesToPDF } from '../../utils/pdfUtils';
import { formatFileSize } from '../../utils/validation';

const JPGtoPDF: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setError('');
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleConvert = async () => {
    if (files.length === 0) {
      setError('Please upload at least one image');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const result = await convertImagesToPDF(files);
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to convert images'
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
    link.download = 'images.pdf';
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
            JPG to PDF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Convert images to a PDF document
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 space-y-8">
          <PDFUploader
            onFiles={handleFilesAdded}
            multiple
            accept="image"
          />

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-lg text-red-800 dark:text-red-200">
              {error}
            </div>
          )}

          {files.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">
                Selected Images ({files.length})
              </h3>
              <div className="space-y-2 mb-6">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-900 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {index + 1}. {file.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveFile(index)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition"
                      disabled={isProcessing}
                    >
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>

              {isProcessing && (
                <div className="mb-6">
                  <ProgressBar progress={progress} label="Converting..." />
                </div>
              )}

              <button
                onClick={handleConvert}
                disabled={isProcessing}
                className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {isProcessing ? 'Converting...' : 'Convert to PDF'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ Converted successfully! ({formatFileSize(resultBlob.size)})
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
                  setFiles([]);
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Convert More Images
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default JPGtoPDF;
