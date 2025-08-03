# PDF Processing React Application

This React application processes PDF documents and prepares them for Large Language Model (LLM) processing. The application extracts text content from PDFs, preserves document structure, and formats the output in a way that's optimal for LLM consumption.

## Features

- PDF file upload and processing
- Text extraction with structure preservation
- Metadata extraction (when available)
- Clean text formatting for LLM input
- Error handling and status feedback
- TypeScript support for type safety

## Project Structure

```
pdf-react/
├── src/
│   ├── components/
│   │   └── PDFUploader.tsx    # PDF upload and processing component
│   ├── utils/
│   │   └── pdfProcessor.ts    # PDF processing utility functions
│   ├── App.tsx               # Main application component
│   └── App.css              # Application styles
└── package.json            # Project dependencies and scripts
```

## Setup Instructions

1. Install Dependencies:
   ```bash
   npm install
   ```

2. Start Development Server:
   ```bash
   npm start
   ```

   The application will be available at `http://localhost:3000`

## Usage

1. Click the file input button to select a PDF file
2. The file will be automatically processed
3. Extracted text and metadata will be displayed in a formatted view
4. The processed text is ready for use with LLMs

## PDF Processing Features

The application provides several PDF processing capabilities:

- **Text Extraction**: Extracts text while maintaining document structure
- **Metadata Processing**: Retrieves document metadata when available
- **Content Formatting**: Normalizes text and removes unnecessary whitespace
- **Error Handling**: Provides clear feedback for processing issues

## Technical Implementation

### PDFUploader Component
- Handles file selection and upload
- Manages processing state
- Provides error feedback
- Emits processed content

### PDF Processing Utility
- Uses PDF.js for PDF parsing
- Extracts text and metadata
- Formats content for LLM use
- Provides type-safe interfaces

### Error Handling
- Validates file input
- Handles PDF processing errors
- Provides user feedback
- Maintains application stability

## Development

To modify or extend the application:

1. PDF Processing Logic:
   - Edit `src/utils/pdfProcessor.ts`
   - Modify text extraction or formatting

2. UI Components:
   - Edit `src/components/PDFUploader.tsx`
   - Modify `src/App.tsx` for layout changes

3. Styling:
   - Edit `src/App.css`
   - Add component-specific styles

## Dependencies

- React 19.1
- TypeScript 4.9
- PDF.js 3.11
- File Saver 2.0

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - Feel free to use and modify according to your needs.
