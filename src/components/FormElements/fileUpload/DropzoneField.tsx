import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { PDFDocument } from "pdf-lib";
import { pdfjs, Document, Page } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import ePub from "epubjs";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { getAuthorByName,getPublisherByName } from "@/services";
import SmContentLoader from "@/components/SmContentLoader";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export async function fileToEpub(file: File) {
  const data = await file.arrayBuffer();
  return ePub(data);
}

const canvasToBlob = (canvas: any): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    if (canvas.toBlob) {
      canvas.toBlob((blob: any) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Failed to convert canvas to blob"));
        }
      }, "image/png");
    } else {
      // Fallback using toDataURL
      const dataURL = canvas.toDataURL("image/png");
      const byteString = atob(dataURL.split(",")[1]);
      const mimeString = dataURL.split(",")[0].split(":")[1].split(";")[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      resolve(new Blob([ab], { type: mimeString }));
    }
  });
};

// Usage remains the same

const blobToFile = (blob: Blob, fileName: string): File => {
  return new File([blob], fileName, {
    type: blob.type,
    lastModified: Date.now(),
  });
};

async function fileToPdf(file: File) {
  const data = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(data, { ignoreEncryption: true });
  return pdfDoc;
}

interface DropzoneFieldPorps {
  setUploadedFile: (file: File | null) => void;
  uploadedFile: File | null;
  setFieldValue: (fieldName: string, value: any) => void;
  coverUrl?: string | null;
  setAuthorSelectedOptions?: (value: FilterDropdownOption[]) => void;
  setPublisherSelectedOptions?: (value: FilterDropdownOption[]) => void;
}

const DropzoneField = ({
  setUploadedFile,
  uploadedFile,
  setFieldValue,
  coverUrl = null,
  setAuthorSelectedOptions,
  setPublisherSelectedOptions,
}:DropzoneFieldPorps) => {
  const [ePubCoverUrl, setEPubCoverUrl] = React.useState<string | null>(null);
  const [fileAuther, setFileAuther] = React.useState<string | null>(null);
  const [filePublisher, setFilePublisher] = React.useState<string | null>(null);
  const [filePublishedDate, setFilePublishedDate] = React.useState<
    string | null
  >("");
  const [fileTitle, setFileTitle] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [fileType, setFileType] = React.useState<string | null>(null);

  const getAuthors = async (value: string) => {
    try {
      const result = await getAuthorByName('?name='+value);
      const response = await result.json();
      const resData = response.data;

      if (result.status == 200 || result.status == 201) {
        if(resData.length > 0){
          resData.map((author: any) => {
            setAuthorSelectedOptions && setAuthorSelectedOptions([{ label: author.name, value: author.id }]);
          });
          const values = resData.map((author: any) => author.id);
          setFieldValue("authorIds",values);
        }
       
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:Author load:", error);
      // Handle login errors
    }
  };

  const getPublishers = async (value: string) => {
    try {
      const result = await getPublisherByName('?name='+value);
      const response = await result.json();
      const resData = response.data;

      if (result.status == 200 || result.status == 201) {
        if(resData.length > 0){
          resData.map((publisher: any) => {
            setPublisherSelectedOptions && setPublisherSelectedOptions([
              { label: publisher.name, value: publisher.id },
            ]);
          });
          const values = resData.map((publisher: any) => publisher.id);
          setFieldValue("publisherIds",values);
        }
        
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:Author load:", error);
      // Handle login errors
    }
  };

  const convertIsoToDateString=(isoString: string): string => {
    const date = new Date(isoString);
    const year = date.getUTCFullYear();
    const month = (date.getUTCMonth() + 1).toString().padStart(2, '0');
    const day = date.getUTCDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    setUploadedFile(file);
    setFieldValue("file", file);
    setFieldValue("fileType", file.type);
    setFileType(file.type);

    if (file.type === "application/pdf") {
      const pdfFile = await fileToPdf(file);

      const title = pdfFile.getTitle() || file.name || `${file.name}`;
      setFieldValue("title", title);
      const data = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: data }).promise;
      const page = await pdf.getPage(1);
      console.log("author:", pdf._pdfInfo);
      const viewport = page.getViewport({ scale: 1.5 });

      const canvas = document.createElement("canvas");
      const context = canvas?.getContext("2d");
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      const renderContext: any = {
        // Change the type of renderContext to 'any'
        canvasContext: context,
        viewport: viewport,
      };
      await page.render(renderContext).promise;
      // convert to blob
      const blob = await canvasToBlob(canvas);
      const coverFile = blobToFile(blob, title + "_thumbnail.png");

      // Convert the canvas to a data URL
      setFieldValue("thumbnail", coverFile);
    } else {
      const epubBook = await fileToEpub(file);
      const metadata = await epubBook.loaded.metadata;
      const title = `${metadata.title}` || file.name;
      setFileTitle(title);
      setFileAuther(metadata.creator);
      getAuthors(metadata.creator);
      setFilePublisher(metadata.publisher);
      getPublishers(metadata.publisher);
      console.log("metadata:", metadata);
      const finalPubDate=convertIsoToDateString(metadata.pubdate);
      setFilePublishedDate(finalPubDate);
      setFieldValue("title", title);
      setFieldValue("publishedDate",finalPubDate);

      epubBook.ready
        .then(() => {
          setIsLoading(true);
          epubBook.locations.generate(1024).then(() => {
            const totalPages = epubBook.locations.length(); // Use length() method here
            setFieldValue("pages", totalPages);
            setIsLoading(false);
          });
        })
        .catch((error) => {
          setIsLoading(false);
          console.error("Error processing the book:", error);
        });

      const cover = await epubBook.coverUrl();
      setEPubCoverUrl(cover);
      epubBook.loaded.cover
        .then((coverUrl) => {
          epubBook.archive.createUrl(coverUrl, { base64: true }).then((url) => {
            fetch(url)
              .then((response) => response.blob())
              .then((blob) => {
                const coverFile = blobToFile(blob, title + "_thumbnail.png");

                // Convert the canvas to a data URL
                setFieldValue("thumbnail", coverFile);
              });
          });
        })
        .catch((err) => console.error("Error loading cover image: ", err));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/epub+zip": [".epub"],
    },
  });

  const fileObject = useMemo(() => {
    return uploadedFile ? URL.createObjectURL(uploadedFile) : null;
  }, [uploadedFile]);
  const pdfPageHeight = 300;

  useEffect(()=>{
    console.log('cover url==',coverUrl);
  },[coverUrl])

  return (
    <>
      <div
        {...getRootProps()}
        className={`dropzone w-full rounded-md border border-slate-300 p-20 ${isDragActive ? "active" : ""}`}
      >
        <input {...getInputProps()} />
        <p>Drag and drop a file here, or click to select a file</p>
      </div>

      {isLoading ? (
        <div className="flex h-20 items-center justify-center">
          <SmContentLoader />
        </div>
      ) : (
        uploadedFile &&
        (fileType == "application/pdf" ? (
          <div className="dropzone w-full overflow-hidden rounded-md border border-slate-300 p-2">
            <Document
              file={fileObject}
              onLoadSuccess={({ numPages }) => {
                setFieldValue("pages", numPages);
              }}
            >
              <Page pageNumber={1} height={pdfPageHeight} />
            </Document>
          </div>
        ) : (
          <div className="dropzone w-full overflow-hidden rounded-md border border-slate-300 p-2">
            <div className="flex items-center space-x-4">
              <img
                src={ePubCoverUrl || ""}
                alt="Cover"
                className="h-auto w-24"
              />
              <div>
                <p>Title: {fileTitle}</p>
                <p>Author: {fileAuther}</p>
                <p>Publisher: {filePublisher}</p>
                <p>Published Date: {filePublishedDate}</p>
              </div>
            </div>
          </div>
        ))
      )}

      {coverUrl && (
        <div className="dropzone w-full overflow-hidden rounded-md border border-slate-300 p-2">
          <div className="flex items-center space-x-4">
            <img src={coverUrl || ""} alt="Cover" className="h-auto w-24" />
          </div>
        </div>
      )}
    </>
  );
};

export default DropzoneField;
