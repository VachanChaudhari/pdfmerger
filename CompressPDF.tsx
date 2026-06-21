import React, { useState } from 'react';
import { Download } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { compressPDF } from '../../utils/pdfUtils';
import { formatFileSize } from '../../utils/validation';

const CompressPDF: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [originalSize, setOriginalSize] = useState(0);

  const handleFilesAdded = (newFiles: File[]) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setOriginalSize(selectedFile.size);
    setError('');
    setResultBlob(null);
  };

  const handleCompress = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const result = await compressPDF(file);
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to compress PDF'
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
    link.download = 'compressed.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const compression = resultBlob
    ? Math.round((1 - resultBlob.size / originalSize) * 100)
    : 0;

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Compress PDF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Reduce PDF file size while maintaining quality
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-slate-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    Original Size
                  </p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {formatFileSize(file.size)}
                  </p>
                </div>

                {resultBlob && (
                  <>
                    <div className="bg-gray-50 dark:bg-slate-900 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Compressed Size
                      </p>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">
                        {formatFileSize(resultBlob.size)}
                      </p>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-sm text-green-700 dark:text-green-300 mb-1">
                        Reduction
                      </p>
                      <p className="text-xl font-bold text-green-700 dark:text-green-300">
                        {compression}%
                      </p>
                    </div>
                  </>
                )}
              </div>

              {isProcessing && (
                <div className="mb-6">
                  <ProgressBar progress={progress} label="Compressing..." />
                </div>
              )}

              <button
                onClick={handleCompress}
                disabled={isProcessing || resultBlob !== null}
                className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {isProcessing ? 'Compressing...' : resultBlob ? 'Already Compressed' : 'Compress PDF'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ PDF compressed successfully! Saved {formatFileSize(originalSize - resultBlob.size)}
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download Compressed PDF
              </button>

              <button
                onClick={() => {
                  setResultBlob(null);
                  setFile(null);
                  setProgress(0);
                  setOriginalSize(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Compress Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CompressPDF;
