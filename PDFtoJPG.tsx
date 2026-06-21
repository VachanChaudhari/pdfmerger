import React, { useState } from 'react';
import { Download } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { convertPDFToImages } from '../../utils/pdfUtils';
import { formatFileSize } from '../../utils/validation';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const PDFtoJPG: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlobs, setResultBlobs] = useState<Blob[]>([]);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = (newFiles: File[]) => {
    setFile(newFiles[0]);
    setError('');
    setResultBlobs([]);
  };

  const handleConvert = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const blobs = await convertPDFToImages(file);
      setResultBlobs(blobs);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to convert PDF'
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
      link.download = 'page.jpg';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      const zip = new JSZip();
      resultBlobs.forEach((blob, index) => {
        zip.file(`page_${index + 1}.jpg`, blob);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      saveAs(zipBlob, 'pages.zip');
    }
  };

  const totalSize = resultBlobs.reduce((acc, blob) => acc + blob.size, 0);

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            PDF to JPG
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Convert PDF pages to JPG images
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
                {isProcessing ? 'Converting...' : 'Convert to JPG'}
              </button>
            </div>
          )}

          {resultBlobs.length > 0 && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ Converted successfully! ({resultBlobs.length} image{resultBlobs.length > 1 ? 's' : ''}, {formatFileSize(totalSize)})
                </p>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">
                  Converted Images
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                  {resultBlobs.map((blob, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 dark:bg-slate-900 rounded-lg text-center"
                    >
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Page {index + 1}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        {formatFileSize(blob.size)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download {resultBlobs.length > 1 ? 'ZIP' : 'JPG'}
              </button>

              <button
                onClick={() => {
                  setResultBlobs([]);
                  setFile(null);
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Convert Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default PDFtoJPG;
