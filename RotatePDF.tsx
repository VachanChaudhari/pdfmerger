import React, { useState } from 'react';
import { Download, Trash2, RotateCw } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { rotatePDFPages, getPDFPageCount } from '../../utils/pdfUtils';
import { validatePageRange, formatFileSize } from '../../utils/validation';

const RotatePDF: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [rotateMode, setRotateMode] = useState<'all' | 'specific'>('all');
  const [pageRange, setPageRange] = useState('');
  const [rotateDegrees, setRotateDegrees] = useState(90);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);

  const handleFilesAdded = async (newFiles: File[]) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setError('');
    setResultBlob(null);
    setPageRange('');

    try {
      const count = await getPDFPageCount(selectedFile);
      setPageCount(count);
    } catch (err) {
      setError('Failed to read PDF');
    }
  };

  const handleRotate = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      let indices: number[];

      if (rotateMode === 'all') {
        indices = Array.from({ length: pageCount }, (_, i) => i);
      } else {
        const validation = validatePageRange(pageRange, pageCount);
        if (!validation.valid) {
          setError(validation.error);
          setIsProcessing(false);
          return;
        }
        indices = validation.pages!.map((p) => p - 1);
      }

      const result = await rotatePDFPages(file, indices, rotateDegrees);
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to rotate PDF'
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
    link.download = 'rotated.pdf';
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
            Rotate PDF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Rotate PDF pages clockwise or counter-clockwise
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
                  Rotation Angle
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="rotateDegrees"
                      value="90"
                      checked={rotateDegrees === 90}
                      onChange={() => setRotateDegrees(90)}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      90° Clockwise
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="rotateDegrees"
                      value="270"
                      checked={rotateDegrees === 270}
                      onChange={() => setRotateDegrees(270)}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      90° Counter-Clockwise
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="rotateDegrees"
                      value="180"
                      checked={rotateDegrees === 180}
                      onChange={() => setRotateDegrees(180)}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      180° Flip
                    </span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Apply To
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="rotateMode"
                      value="all"
                      checked={rotateMode === 'all'}
                      onChange={() => setRotateMode('all')}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      All Pages
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-900">
                    <input
                      type="radio"
                      name="rotateMode"
                      value="specific"
                      checked={rotateMode === 'specific'}
                      onChange={() => setRotateMode('specific')}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-900 dark:text-white font-medium">
                      Specific Pages
                    </span>
                  </label>
                </div>
              </div>

              {rotateMode === 'specific' && (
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
                onClick={handleRotate}
                disabled={isProcessing || (rotateMode === 'specific' && !pageRange.trim())}
                className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
              >
                <RotateCw className="w-5 h-5" />
                {isProcessing ? 'Rotating...' : 'Rotate PDF'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ PDF rotated successfully! ({formatFileSize(resultBlob.size)})
                </p>
              </div>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
              >
                <Download className="w-5 h-5" />
                Download Rotated PDF
              </button>

              <button
                onClick={() => {
                  setResultBlob(null);
                  setFile(null);
                  setPageRange('');
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Rotate Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default RotatePDF;
