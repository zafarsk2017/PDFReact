import React, { useState } from 'react';
import { PDFUploader } from './components/PDFUploader';
import './App.css';

function App() {
  const [processedText, setProcessedText] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleProcessed = (text: string) => {
    setProcessedText(text);
    setError('');
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setProcessedText('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>PDF Processor for LLM</h1>
      </header>
      <main>
        <section className="upload-section">
          <h2>Upload PDF</h2>
          <PDFUploader onProcessed={handleProcessed} onError={handleError} />
        </section>

        {error && (
          <section className="error-section">
            <div className="error-message">{error}</div>
          </section>
        )}

        {processedText && (
          <section className="result-section">
            <h2>Processed Content</h2>
            <div className="processed-text">
              <pre>{processedText}</pre>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
