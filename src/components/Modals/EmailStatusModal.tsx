import React from "react";
import Modal from "./Modal";

interface StatusModalTypeProps {
  isOpen: boolean;
  onClose: () => void;
  statusHandler: (id: number) => void;
  item: any | null;
  message: string;
}

const EmailStatusModal = ({
  isOpen,
  onClose,
  statusHandler,
  item,
  message,
}: StatusModalTypeProps) => {
  const handleStatus = () => {
    statusHandler(item?.uniqueKey || 0);
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="">
      {message}
      <div className="flex flex-row space-x-2 pt-4">
        <button
          type="submit"
          onClick={handleStatus}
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
    </Modal>
  );
};

export default EmailStatusModal;
