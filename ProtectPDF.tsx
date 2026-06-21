import React, { useState } from 'react';
import { Download, Lock } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { PDFDocument } from 'pdf-lib';
import { formatFileSize } from '../../utils/validation';
import { loadPDFArrayBuffer } from '../../utils/pdfUtils';

const ProtectPDF: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [userPassword, setUserPassword] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = (newFiles: File[]) => {
    setFile(newFiles[0]);
    setError('');
    setResultBlob(null);
  };

  const handleProtect = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    if (!userPassword && !ownerPassword) {
      setError('Please enter at least one password');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const arrayBuffer = await loadPDFArrayBuffer(file);
      const pdfDoc = await PDFDocument.load(arrayBuffer);

      if (userPassword || ownerPassword) {
        pdfDoc.encrypt({
          userPassword: userPassword || '',
          ownerPassword: ownerPassword || '',
          permissions: {
            printing: 'highResolution',
            modifyContents: false,
            copying: false,
            modifyAnnotations: false,
          },
        });
      }

      const result = await pdfDoc.save();
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to protect PDF'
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
    link.download = 'protected.pdf';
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
            Protect PDF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Encrypt PDF with password protection
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 space-y-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-lg text-blue-800 dark:text-blue-200">
            <p className="text-sm">
              <strong>Note:</strong> pdf-lib has limited encryption capabilities. For advanced PDF protection, consider using a dedicated PDF protection tool.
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
                    User Password (optional)
                  </label>
                  <input
                    type="password"
                    value={userPassword}
                    onChange={(e) => setUserPassword(e.target.value)}
                    placeholder="Password to open PDF"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Users will need this password to open the PDF
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Owner Password (optional)
                  </label>
                  <input
                    type="password"
                    value={ownerPassword}
                    onChange={(e) => setOwnerPassword(e.target.value)}
                    placeholder="Password for permissions"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Restricts copying and printing
                  </p>
                </div>
              </div>

              {isProcessing && (
                <div className="mt-6">
                  <ProgressBar progress={progress} label="Processing..." />
                </div>
              )}

              <button
                onClick={handleProtect}
                disabled={isProcessing || (!userPassword && !ownerPassword)}
                className="w-full mt-6 bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <Lock className="w-5 h-5" />
                {isProcessing ? 'Protecting...' : 'Protect PDF'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ PDF protected successfully! ({formatFileSize(resultBlob.size)})
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download Protected PDF
              </button>

              <button
                onClick={() => {
                  setResultBlob(null);
                  setFile(null);
                  setUserPassword('');
                  setOwnerPassword('');
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Protect Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ProtectPDF;
