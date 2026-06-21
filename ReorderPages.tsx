import React, { useState } from 'react';
import { Download, GripVertical } from 'lucide-react';
import PDFUploader from '../../components/PDFUploader';
import ProgressBar from '../../components/ProgressBar';
import { reorderPages, getPDFPageCount } from '../../utils/pdfUtils';
import { formatFileSize } from '../../utils/validation';

const ReorderPages: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageOrder, setPageOrder] = useState<number[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleFilesAdded = async (newFiles: File[]) => {
    const selectedFile = newFiles[0];
    setFile(selectedFile);
    setError('');
    setResultBlob(null);

    try {
      const count = await getPDFPageCount(selectedFile);
      setPageCount(count);
      setPageOrder(Array.from({ length: count }, (_, i) => i));
    } catch (err) {
      setError('Failed to read PDF');
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newOrder = [...pageOrder];
    const draggedItem = newOrder[draggedIndex];
    newOrder.splice(draggedIndex, 1);
    newOrder.splice(dropIndex, 0, draggedItem);
    setPageOrder(newOrder);
    setDraggedIndex(null);
  };

  const handleReorder = async () => {
    if (!file) {
      setError('Please upload a PDF file');
      return;
    }

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);

      const result = await reorderPages(file, pageOrder);
      const blob = new Blob([result], { type: 'application/pdf' });
      setResultBlob(blob);
      setProgress(100);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to reorder pages'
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
    link.download = 'reordered.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isReordered = pageOrder.some((page, idx) => page !== idx);

  return (
    <main className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Reorder Pages
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Drag pages to rearrange them in your PDF
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 space-y-8">
          <PDFUploader onFiles={handleFilesAdded} multiple={false} />

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-lg text-red-800 dark:text-red-200">
              {error}
            </div>
          )}

          {file && pageCount > 0 && (
            <div>
              <p className="font-medium text-gray-900 dark:text-white mb-4">
                {file.name} ({pageCount} pages)
              </p>

              <div className="mb-6">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Drag pages to reorder:
                </p>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {pageOrder.map((pageNum, index) => (
                    <div
                      key={index}
                      draggable
                      onDragStart={() => handleDragStart(index)}
                      onDragOver={handleDragOver}
                      onDrop={() => handleDrop(index)}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-900 rounded-lg cursor-move hover:bg-gray-100 dark:hover:bg-slate-700 transition"
                    >
                      <GripVertical className="w-5 h-5 text-gray-400" />
                      <span className="font-medium text-gray-900 dark:text-white">
                        Page {pageNum + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {isProcessing && (
                <div className="mb-6">
                  <ProgressBar progress={progress} label="Processing..." />
                </div>
              )}

              <button
                onClick={handleReorder}
                disabled={isProcessing || !isReordered}
                className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {isProcessing ? 'Reordering...' : 'Apply Changes'}
              </button>
            </div>
          )}

          {resultBlob && (
            <div>
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg mb-6">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  ✓ Pages reordered successfully! ({formatFileSize(resultBlob.size)})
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
                  setPageOrder([]);
                  setProgress(0);
                }}
                className="w-full mt-3 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition"
              >
                Reorder Another PDF
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ReorderPages;
