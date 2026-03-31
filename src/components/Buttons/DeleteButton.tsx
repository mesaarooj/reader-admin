import React from "react";
interface ButtonParamTypes {
  label?: string;
  title?: string;
  setIsOpen: (value: boolean) => void;
  item:any;
  setItem:(item:any)=>void;
}
const DeleteButton = ({ label,title,setIsOpen,item,setItem }: ButtonParamTypes) => {
  const handleOpen = () => {
    setItem(item);
    setIsOpen(true);
  };
  
  return (
    <>
    <button
      title={title}
      className="font-medium text-red dark:text-red"
      onClick={handleOpen}
    >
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
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"
        />
      </svg>
    </button>
    </>
  );
};

export default DeleteButton;
