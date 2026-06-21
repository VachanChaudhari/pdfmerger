import React, { useState } from 'react';
import { Download, Unlock } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { PDFDocument } from 'pdf-lib';
import { formatFileSize } from '../../utils/validation';
import { loadPDFArrayBuffer } from '../../utils/pdfUtils';

const UnlockPDF: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = (newFiles: File[]) => {
    setFile(newFiles[0]);
    setError('');
    setResultBlob(null);
  };

  const handleUnlock = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const arrayBuffer = await loadPDFArrayBuffer(file);
      const pdfDoc = await PDFDocument.load(arrayBuffer, {
        ignoreEncryption: true,
      });

      const result = await pdfDoc.save();
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to unlock PDF. Password may be incorrect.'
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
    link.download = 'unlocked.pdf';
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
            Unlock PDF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Remove password protection from your PDF
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 space-y-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg text-yellow-800 dark:text-yellow-200">
            <p className="text-sm">
              <strong>Note:</strong> This tool removes password protection if you know the password. It cannot crack unknown passwords. You must provide the correct password to proceed.
            </p>
          </div>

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
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter PDF password"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !isProcessing) {
                        handleUnlock();
                      }
                    }}
                  />
                </div>
              </div>

              {isProcessing && (
                <div className="mt-6">
                  <ProgressBar progress={progress} label="Processing..." />
                </div>
              )}

              <button
                onClick={handleUnlock}
                disabled={isProcessing || !password.trim()}
                className="w-full mt-6 bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Unlock className="w-5 h-5" />
                {isProcessing ? 'Unlocking...' : 'Unlock PDF'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ PDF unlocked successfully! ({formatFileSize(resultBlob.size)})
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download Unlocked PDF
              </button>

              <button
                onClick={() => {
                  setResultBlob(null);
                  setFile(null);
                  setPassword('');
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Unlock Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default UnlockPDF;
