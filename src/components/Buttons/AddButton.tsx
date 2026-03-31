import Link from 'next/link'
import React from 'react'
interface ButtonParamTypes{
    label?:string;
    url:string;
    title?:string
}
const AddButton = ({label,title,url}:ButtonParamTypes) => {
  return (
    <Link
    href={url}
    title={title}
    className="inline-flex items-center justify-center bg-primary px-2 py-2 text-center font-medium text-white hover:bg-opacity-90 lg:px-8 xl:px-5"
  >
    <span>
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
          d="M5 12h14m-7 7V5"
        />
      </svg>
    </span>
    {label}
  </Link>
  )
}

export default AddButton