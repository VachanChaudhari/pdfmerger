import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';
import { validateFile, validateImageFile } from '../utils/validation';

interface PDFUploaderProps {
  onFiles: (files: File[]) => void;
  multiple?: boolean;
  accept?: 'pdf' | 'image';
  maxSize?: number;
}

const PDFUploader: React.FC<PDFUploaderProps> = ({
  onFiles,
  multiple = true,
  accept = 'pdf',
  maxSize,
}) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const validator = accept === 'image' ? validateImageFile : validateFile;

      const validFiles = acceptedFiles.filter((file) => {
        const validation = validator(file);
        if (!validation.valid) {
          alert(validation.error);
          return false;
        }
        return true;
      });

      if (validFiles.length > 0) {
        onFiles(multiple ? validFiles : [validFiles[0]]);
      }
    },
    [multiple, accept, onFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept === 'pdf' ? { 'application/pdf': ['.pdf'] } : { 'image/*': ['.jpg', '.png', '.webp'] },
    multiple,
    maxSize,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition ${
        isDragActive
          ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/20'
          : 'border-gray-300 dark:border-slate-600 hover:border-sky-400'
      }`}
    >
      <input {...getInputProps()} />
      <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
      {isDragActive ? (
        <div>
          <p className="text-lg font-semibold text-sky-600">Drop files here...</p>
        </div>
      ) : (
        <div>
          <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Drop {accept === 'pdf' ? 'PDF files' : 'images'} here
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            or click to select {multiple ? 'files' : 'a file'}
          </p>
        </div>
      )}
    </div>
  );
};

export default PDFUploader;
