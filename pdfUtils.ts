import {
  PDFDocument,
  PDFPage,
  PDFFont,
  rgb,
  degrees,
} from 'pdf-lib';
import * as pdfjs from 'pdfjs-dist';
import { getDocument } from 'pdfjs-dist';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export const loadPDFArrayBuffer = async (file: File): Promise<ArrayBuffer> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

export const getPDFPageCount = async (file: File): Promise<number> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdf = await getDocument(arrayBuffer).promise;
  return pdf.numPages;
};

export const mergePDFs = async (files: File[]): Promise<Uint8Array> => {
  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await loadPDFArrayBuffer(file);
    const sourcePdf = await PDFDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(
      sourcePdf,
      sourcePdf.getPageIndices()
    );
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  return mergedPdf.save();
};

export const splitPDFByPages = async (
  file: File,
  pageIndices: number[]
): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const sourcePdf = await PDFDocument.load(arrayBuffer);
  const newPdf = await PDFDocument.create();

  for (const index of pageIndices) {
    const [copiedPage] = await newPdf.copyPages(sourcePdf, [index]);
    newPdf.addPage(copiedPage);
  }

  return newPdf.save();
};

export const splitPDFAll = async (file: File): Promise<Uint8Array[]> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const sourcePdf = await PDFDocument.load(arrayBuffer);
  const results: Uint8Array[] = [];

  for (let i = 0; i < sourcePdf.getPageCount(); i++) {
    const newPdf = await PDFDocument.create();
    const [copiedPage] = await newPdf.copyPages(sourcePdf, [i]);
    newPdf.addPage(copiedPage);
    results.push(await newPdf.save());
  }

  return results;
};

export const rotatePDFPages = async (
  file: File,
  pageIndices: number[],
  degrees_rotation: number
): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const pageIndicesSet = new Set(pageIndices);

  pdfDoc.getPages().forEach((page, index) => {
    if (pageIndicesSet.has(index)) {
      const currentRotation = page.getRotation();
      page.setRotation(degrees(currentRotation.angle + degrees_rotation));
    }
  });

  return pdfDoc.save();
};

export const deletePages = async (
  file: File,
  pageIndices: number[]
): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdfDoc = await PDFDocument.load(arrayBuffer);

  const sortedIndices = pageIndices.sort((a, b) => b - a);
  for (const index of sortedIndices) {
    pdfDoc.removePage(index);
  }

  return pdfDoc.save();
};

export const reorderPages = async (
  file: File,
  newOrder: number[]
): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const sourcePdf = await PDFDocument.load(arrayBuffer);
  const newPdf = await PDFDocument.create();

  for (const index of newOrder) {
    const [copiedPage] = await newPdf.copyPages(sourcePdf, [index]);
    newPdf.addPage(copiedPage);
  }

  return newPdf.save();
};

export const addWatermark = async (
  file: File,
  text: string,
  opacity: number,
  fontSize: number,
  position: 'center' | 'top-right' | 'bottom-left'
): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdfDoc = await PDFDocument.load(arrayBuffer);

  const opacityValue = opacity / 100;

  for (const page of pdfDoc.getPages()) {
    const { width, height } = page.getSize();

    let x = width / 2;
    let y = height / 2;

    if (position === 'top-right') {
      x = width - 50;
      y = height - 50;
    } else if (position === 'bottom-left') {
      x = 50;
      y = 50;
    }

    page.drawText(text, {
      x,
      y,
      size: fontSize,
      color: rgb(0.5, 0.5, 0.5),
      opacity: opacityValue,
    });
  }

  return pdfDoc.save();
};

export const addPageNumbers = async (
  file: File,
  position: 'top' | 'bottom' | 'top-right' | 'bottom-right',
  startPage: number = 1,
  format: string = '{page}'
): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const pages = pdfDoc.getPages();

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const { width, height } = page.getSize();
    const pageNum = startPage + i;
    const text = format.replace('{page}', pageNum.toString());

    let x = width / 2;
    let y = position.includes('bottom') ? 30 : height - 30;

    if (position.includes('right')) {
      x = width - 50;
    }

    page.drawText(text, {
      x,
      y,
      size: 12,
      color: rgb(0, 0, 0),
    });
  }

  return pdfDoc.save();
};

export const convertImagesToPDF = async (
  files: File[]
): Promise<Uint8Array> => {
  const pdfDoc = await PDFDocument.create();

  for (const file of files) {
    const arrayBuffer = await loadPDFArrayBuffer(file);
    const mimeType = file.type;

    let image;
    if (mimeType === 'image/png') {
      image = await pdfDoc.embedPng(arrayBuffer);
    } else if (mimeType === 'image/jpeg') {
      image = await pdfDoc.embedJpg(arrayBuffer);
    } else {
      continue;
    }

    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();

    const imgWidth = image.width;
    const imgHeight = image.height;
    const ratio = Math.min(width / imgWidth, height / imgHeight);

    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    const x = (width - newWidth) / 2;
    const y = (height - newHeight) / 2;

    page.drawImage(image, {
      x,
      y,
      width: newWidth,
      height: newHeight,
    });
  }

  return pdfDoc.save();
};

export const convertPDFToImages = async (
  file: File
): Promise<Blob[]> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdf = await getDocument(arrayBuffer).promise;
  const images: Blob[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const scale = 2;
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const context = canvas.getContext('2d');

    if (!context) throw new Error('Canvas context not available');

    await page.render({
      canvasContext: context,
      viewport,
    }).promise;

    const blob = await new Promise<Blob>((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob!);
      }, 'image/jpeg', 0.9);
    });

    images.push(blob);
  }

  return images;
};

export const compressPDF = async (file: File): Promise<Uint8Array> => {
  const arrayBuffer = await loadPDFArrayBuffer(file);
  const pdfDoc = await PDFDocument.load(arrayBuffer, {
    ignoreEncryption: true,
  });

  for (const page of pdfDoc.getPages()) {
    const { width, height } = page.getSize();
    page.scaleContent(0.95, 0.95);
  }

  return pdfDoc.save();
};
