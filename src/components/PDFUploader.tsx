import React, { useState } from 'react';
import { processPDF, prepareForLLM } from '../utils/pdfProcessor';

interface PDFUploaderProps {
  onProcessed: (text: string) => void;
  onError: (error: string) => void;
}

export const PDFUploader: React.FC<PDFUploaderProps> = ({ onProcessed, onError }) => {
  const [processing, setProcessing] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setProcessing(true);
    try {
      const processedContent = await processPDF(file);
      const formattedText = prepareForLLM(processedContent);
      onProcessed(formattedText);
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Failed to process PDF');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="pdf-uploader">
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileUpload}
        disabled={processing}
      />
      {processing && <div>Processing PDF...</div>}
    </div>
  );
};
