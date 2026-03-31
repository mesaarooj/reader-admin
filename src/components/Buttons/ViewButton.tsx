import React from "react";
interface ButtonParamTypes {
  label?: string;
  title?: string;
  setIsOpen: (value: boolean) => void;
  item: any;
  setItem: (user: any) => void;
}
const ViewButton = ({
  label,
  title,
  setIsOpen,
  item,
  setItem,
}: ButtonParamTypes) => {
  const handleOpen = () => {
    setItem(item);
    setIsOpen(true);
  };

  return (
    <>
      <button
        title={title}
        className=" font-medium text-primary dark:text-primary"
        onClick={handleOpen}
      >
        <div className="flex items-center">
          <svg
            className="text-gray-800 h-6 w-6 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeWidth={2}
              d="M21 12c0 1.2-4.03 6-9 6s-9-4.8-9-6c0-1.2 4.03-6 9-6s9 4.8 9 6Z"
            />
            <path
              stroke="currentColor"
              strokeWidth={2}
              d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
        </div>
        
      </button>
    </>
  );
};

export default ViewButton;
