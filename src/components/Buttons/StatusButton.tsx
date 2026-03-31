import React from "react";
interface ButtonParamTypes {
  label?: string;
  title?: string;
  setIsOpen?: (value: boolean) => void;
  item:any;
  setItem?:(user:any)=>void;
}
const StatusButton = ({ label,title,setIsOpen,item,setItem }: ButtonParamTypes) => {
  const handleOpen = () => {
    if (setItem) {
      setItem(item);
    }
    if (setIsOpen) {
      setIsOpen(true);
    }
  };
  
  return (
    <>
    <button
      title={title}
      className={item.status === false ? "font-medium text-red dark:text-red":" font-medium text-primary dark:text-primary"}
      onClick={handleOpen}
    >
      <div className="flex items-center">
        <div className="me-2 h-2.5 w-2.5 rounded-full bg-green-500" />{" "}
            {item.status === false ? "Inactive" : "Active"}
        </div>
    </button>
    </>
  );
};

export default StatusButton;
