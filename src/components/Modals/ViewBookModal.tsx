import React from "react";
import Modal from "./Modal";
import ImageView from "../Img/ImageView";

interface ViewBookModalTypeProps {
  isOpen: boolean;
  onClose: () => void;
  item: any | null;
  title: string;
}

const ViewBookModal = ({
  isOpen,
  onClose,
  item,
  title,
}: ViewBookModalTypeProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <ul className="max-w-md space-y-1 text-gray-500 list-disc list-inside dark:text-gray-400">
      <li>title : {item?.title} ({item?.file_types && item.file_types.length > 0 && item.file_types.join(", ")})</li>
      <li>thumbnail : 
        {item && item.thumbnail && <ImageView srcPath={item?.thumbnail} alt={item?.title} />}
      </li>
      <li>isbn : {item?.isbn}</li>
      <li>published date : {item?.publishedDate}</li>
      <li>authors : {item?.authors && item.authors.length > 0 && item.authors.join(", ")}</li>
      <li>publishers : {item?.publishers && item.publishers.length > 0 && item.publishers.join(", ")}</li>
      <li>categories : {item?.categories && item.categories.length > 0 && item.categories.join(", ")}</li>
      <li>source : {item?.sources && item.sources.length > 0 && item.sources.join(", ")}</li>
      <li>pages : {item?.pages}</li>
      <li>imprint : {item?.imprint}</li>
      <li>price : {item?.price} {item?.currency}</li>
    </ul>
    </Modal>
  );
};

export default ViewBookModal;
