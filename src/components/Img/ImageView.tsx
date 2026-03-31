import React, { useEffect, useState } from "react";

interface ImageViewProps {
  srcPath: string;
  alt: string;
  fallback?: string;
  large?: boolean;
}

const ImageView = ({ srcPath, alt, large = false }: ImageViewProps) => {
  const [thumb, setThumb] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoad = () => {
    setIsLoading(false); // Hide loader when the image is loaded
  };

  const handleError = () => {
    setThumb("/book.png"); // Use fallback image on error
    setIsLoading(false); // Ensure loading is set to false even if fallback is used
  };

  useEffect(() => {
    setIsLoading(true); // Show loader when new image is requested
    if (srcPath == null || srcPath == "") {
      setThumb("/book.png");
    } else {
      setThumb(srcPath); // Set the new image source
    }
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && (
        <img src={"spinner.gif"} alt="Loading..." width="100" height="100" />
      )}

      {thumb && (
        <img
          src={thumb}
          alt={alt}
          width="100"
          height="100"
          onError={handleError}
          style={{ opacity: isLoading ? 0 : 1 }}
          draggable={false}
          loading={large ? "eager" : "lazy"}
          onLoad={handleLoad}
        />
      )}
    </>
  );
};

export default ImageView;
