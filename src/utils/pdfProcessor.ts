import * as pdfjsLib from 'pdfjs-dist';
import { TextItem } from 'pdfjs-dist/types/src/display/api';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

interface ProcessedPDFContent {
  text: string;
  pages: number;
  metadata?: { [key: string]: string };
}

export const processPDF = async (file: File): Promise<ProcessedPDFContent> => {
  try {
    // Read the PDF file as ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    
    // Load the PDF document
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const numPages = pdf.numPages;
    
    // Get metadata if available
    const metadata = await pdf.getMetadata().catch(() => null);
    
    // Extract text from all pages
    const textContent: string[] = [];
    
    for (let i = 1; i <= numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => 'str' in item ? item.str : '')
        .join(' ');
      textContent.push(pageText);
    }
    
    return {
      text: textContent.join('\n'),
      pages: numPages,
      metadata: metadata?.info ? Object.fromEntries(
        Object.entries(metadata.info).map(([key, value]) => [key, String(value)])
      ) : undefined
    };
  } catch (error) {
    console.error('Error processing PDF:', error);
    throw new Error('Failed to process PDF file');
  }
};

export const extractRelevantContent = (text: string): string => {
  // Here you can implement custom logic to clean and format the text
  // For example: remove extra whitespace, normalize text, etc.
  return text
    .replace(/\s+/g, ' ')
    .trim();
};

export const prepareForLLM = (content: ProcessedPDFContent): string => {
  // Format the content in a way that's optimal for your LLM
  const metadata = content.metadata 
    ? `Document Metadata:\n${Object.entries(content.metadata)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n')}\n\n`
    : '';

  return `${metadata}Document Content:\n${extractRelevantContent(content.text)}`;
};
