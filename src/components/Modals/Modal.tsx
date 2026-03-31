import React, { useState, useEffect } from 'react';

interface ModalProps {
  title?: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ title,isOpen,onClose, children }) => {
  // Prevent body from scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-40 flex justify-center items-center p-4">
      <div className="relative p-4 w-full max-w-md max-h-full">
         {/* Modal content */}
        <div className="dark:bg-gray-700 relative rounded-lg bg-white shadow">
          {/* modal header */}
          <div className="dark:border-gray-600 flex items-center justify-between border-slate-300 rounded-t border-b p-4 md:p-5">
            <h3 className="text-gray-900 text-lg font-semibold dark:text-white ">
              {title || ''}
            </h3>
            <button
              type="button"
              className="text-gray-4 hover:text-gray-900 dark:hover:bg-gray-600 ms-auto inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm dark:hover:text-red"
              data-modal-toggle="crypto-modal"
              onClick={onClose}
            >
              <svg
                className="w-6 h-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18 17.94 6M18 18 6.06 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>
          {/* end modal header */}

          {/* modal body */}
          <div className="p-4 md:p-5">
                  {children}
          </div>
          {/* end modal body */}

          </div>
          {/* end modal content */}

        </div>
    </div>
  );
};

export default Modal;
