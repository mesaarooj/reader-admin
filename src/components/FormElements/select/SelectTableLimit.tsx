import React from 'react'
interface TableLimitProps {
  itemsPerPage: number;
  setItemsPerPage: (itemsPerPage: number) => void;
  setCurrentPage: (currentPage: number) => void;
}
const SelectTableLimit = ({itemsPerPage,setItemsPerPage,setCurrentPage}:TableLimitProps) => {
  const handlePerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newItemsPerPage = parseInt(event.target.value, 10);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page on items per page change
  };
  return (
    <select
        id="countries"
        value={itemsPerPage} 
        onChange={handlePerPageChange}
        className="bg-gray-50 border border-slate-300 w-20 text-gray-900 text-sm rounded-none focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    >
    <option value="10">10</option>
    <option value="25">25</option>
    <option value="50">50</option>
    <option value="100">100</option>
  </select>
  )
}

export default SelectTableLimit