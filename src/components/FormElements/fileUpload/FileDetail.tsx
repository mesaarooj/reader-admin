import React, { useState, useEffect } from 'react';
import { Document, Page } from 'react-pdf';

const PdfCoverPage = ({ file }: { file: any }) => {
const [numPages, setNumPages] = useState<number | null>(null);

function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    console.log('num pages===',numPages);
    setNumPages(numPages);
}

  return (
    <div>
      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
        options={{
          cMapUrl: 'cmaps/',
          cMapPacked: true,
        }}
      >
        <Page pageNumber={1} />
      </Document>
    </div>
  );
};

export default PdfCoverPage;
