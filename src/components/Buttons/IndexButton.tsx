import Link from "next/link";
import React from "react";
interface ButtonParamTypes {
  label?: string;
  title?: string;
  url: string;
}
const IndexButton = ({ label,title,url }: ButtonParamTypes) => {
  return (
    <Link
      href={url}
      title={title}
      className="font-medium text-blue-600 dark:text-blue-500"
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
            strokeWidth={2}
            d="M5 7h14M5 12h14M5 17h14"
            />
        </svg>
     
    </Link>
  );
};

export default IndexButton;
