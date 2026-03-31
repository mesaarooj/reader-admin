import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import SmContentLoader from "@/components/SmContentLoader";

interface ImageUploadPorps {
  setFieldValue: (fieldName: string, value: any) => void;
  fieldName: string;
  coverUrl?: string | null;
}

const ImageUploadField = ({
  setFieldValue,
  fieldName,
  coverUrl = null
}:ImageUploadPorps) => {

    const [imageUrl,setImageUrl]=useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setIsLoading(true);
    const file = acceptedFiles[0];
    setFieldValue(fieldName, file);
    const reader = new FileReader();
    reader.onload = () => {
        const result = reader.result as string;
        setImageUrl(result);
    };
    reader.readAsDataURL(file);
    setIsLoading(false);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
        "image/*": [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp"],
    }
  });

  return (
    <>
      <div
        {...getRootProps()}
        className={`dropzone w-full rounded-md border border-slate-300 p-20 ${isDragActive ? "active" : ""}`}
      >
        <input {...getInputProps()} />
        <p>Drag and drop a image here, or click to select a image</p>
      </div>

      {isLoading ? (
        <div className="flex h-20 items-center justify-center">
          <SmContentLoader />
        </div>
      ) : (
        imageUrl && 
        <div className="dropzone w-full overflow-hidden rounded-md border border-slate-300 p-2">
          <div className="flex items-center space-x-4">
            <img src={imageUrl || ""} alt="Cover" className="h-auto w-24" />
          </div>
        </div>
      )}

      { coverUrl && !imageUrl && 
        <div className="dropzone w-full overflow-hidden rounded-md border border-slate-300 p-2">
          <div className="flex items-center space-x-4">
            <img src={coverUrl || ""} alt="Cover" className="h-auto w-24" />
          </div>
        </div>
      }
    </>
  );
};

export default ImageUploadField;
