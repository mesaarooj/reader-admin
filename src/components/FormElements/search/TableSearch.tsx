import React from "react";
interface TableSearchProps {
    searchParam: string;
    setSearchParam: (searchParam: string) => void;
}
const TableSearch = ({searchParam,setSearchParam}:TableSearchProps) => {
  return (
    <div className="relative rounded-none">
      <div className="rtl:inset-r-0 pointer-events-none absolute inset-y-0 left-0 flex items-center ps-3 rtl:right-0">
        <svg
          className="text-gray-500 dark:text-gray-400 h-5 w-5"
          aria-hidden="true"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <input
        type="text"
        id="table-search"
        name="query"
        value={searchParam}
        onChange={(e) => setSearchParam(e.target.value)}
        className="text-gray-900 bg-gray-50 dark:bg-gray-700 dark:placeholder-gray-400 block w-80 rounded-none border border-slate-300 p-2 ps-10 text-sm focus:border-blue-500 focus:ring-blue-500 dark:border-slate-300 dark:text-white dark:focus:border-blue-300 dark:focus:ring-blue-300"
        placeholder="Search for items"
      />
    </div>
  );
};

export default TableSearch;
