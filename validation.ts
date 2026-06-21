import { MAX_FILE_SIZE } from './constants';

export const validateFile = (file: File): { valid: boolean; error?: string } => {
  if (!file) {
    return { valid: false, error: 'No file selected' };
  }

  if (!file.type.includes('pdf')) {
    return { valid: false, error: 'File must be a PDF' };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`,
    };
  }

  return { valid: true };
};

export const validateImageFile = (
  file: File
): { valid: boolean; error?: string } => {
  if (!file) {
    return { valid: false, error: 'No file selected' };
  }

  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'File must be JPG, PNG, or WebP image',
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`,
    };
  }

  return { valid: true };
};

export const validatePageRange = (
  range: string,
  maxPages: number
): { valid: boolean; pages?: number[]; error?: string } => {
  if (!range.trim()) {
    return { valid: false, error: 'Page range cannot be empty' };
  }

  const pages: Set<number> = new Set();

  const parts = range.split(',');
  for (const part of parts) {
    const trimmed = part.trim();

    if (trimmed.includes('-')) {
      const [start, end] = trimmed.split('-').map((x) => parseInt(x.trim()));

      if (isNaN(start) || isNaN(end)) {
        return { valid: false, error: 'Invalid page range format' };
      }

      if (start < 1 || end > maxPages || start > end) {
        return {
          valid: false,
          error: `Page range must be between 1 and ${maxPages}`,
        };
      }

      for (let i = start; i <= end; i++) {
        pages.add(i);
      }
    } else {
      const page = parseInt(trimmed);

      if (isNaN(page)) {
        return { valid: false, error: 'Invalid page number' };
      }

      if (page < 1 || page > maxPages) {
        return {
          valid: false,
          error: `Page number must be between 1 and ${maxPages}`,
        };
      }

      pages.add(page);
    }
  }

  const sortedPages = Array.from(pages).sort((a, b) => a - b);

  if (sortedPages.length === 0) {
    return { valid: false, error: 'No valid pages selected' };
  }

  return { valid: true, pages: sortedPages };
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};
