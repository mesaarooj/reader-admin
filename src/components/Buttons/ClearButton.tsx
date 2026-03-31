import React from "react";
interface ButtonParamTypes {
  label?: string;
  title?: string;
  clearFilter: () => void;
}
const ClearButton = ({ label,title,clearFilter}: ButtonParamTypes) => {
  return (
    <>
    <button
      title={title}
      className="inline-flex items-center rounded-md bg-red px-3 ml-1 py-2 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
      onClick={clearFilter}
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
        {label}
    </button>
    </>
  );
};

export default ClearButton;
