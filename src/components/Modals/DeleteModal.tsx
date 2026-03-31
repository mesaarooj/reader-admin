import React from "react";
import Modal from "./Modal";
import SmContentLoader from "../SmContentLoader";

interface DeleteModalTypeProps {
  isOpen: boolean;
  onClose: () => void;
  deleteHandler: (id: number) => void;
  item: any;
  message: string;
  isLoading?: boolean;
}

const DeleteModal = ({
  isOpen,
  onClose,
  deleteHandler,
  item,
  message,
  isLoading=false
}: DeleteModalTypeProps) => {
  const handleDelete = () => {
    deleteHandler(item?.id || 0);
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
       {message}
      <div className="flex flex-row space-x-2 pt-4">
        <button
          type="submit"
          onClick={handleDelete}
          className="w-15 rounded-none bg-green-700 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Yes
        </button>

        <button
          type="submit"
          onClick={onClose}
          className="w-15 rounded-none bg-slate-400 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          No
        </button>
      </div>
      <div className="flex flex-row space-x-2 pt-4">
        { isLoading && <SmContentLoader /> }
      </div> 
    </Modal>
  );
};

export default DeleteModal;
