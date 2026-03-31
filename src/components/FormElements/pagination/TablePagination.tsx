import React from "react";
interface TablePaginationProps {
  total: number; // Total number of items
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  startPage?: number;
  endPage?: number;
}

const TablePagination: React.FC<TablePaginationProps> = ({
  total,
  itemsPerPage,
  currentPage,
  onPageChange,
  startPage,
  endPage,
}) => {
  const pageCount = Math.ceil(total / itemsPerPage);
  const maxPages = 10;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);
  const lastePages=pages.slice(-3);

  return (
    <nav
      className="flex-column mb-5 flex flex-wrap items-center justify-between pt-5 md:flex-row"
      aria-label="Table navigation"
    >
      <span className="text-gray-500 dark:text-gray-400 mb-4 block w-full text-sm font-normal md:mb-0 md:inline md:w-auto">
        Showing{" "}
        <span className="text-gray-900 font-semibold dark:text-white">
          {startPage}-{endPage}
        </span>{" "}
        of{" "}
        <span className="text-gray-900 font-semibold dark:text-white">
          {total}
        </span>
      </span>
      <ul className="inline-flex h-8 -space-x-px rounded-none text-sm rtl:space-x-reverse">
        <li>
          <a
            href="#"
            onClick={() => {
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
            className={`text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 flex h-8 items-center justify-center border border-slate-300 bg-white px-3 leading-tight dark:hover:text-white ${
              currentPage > 1 ? "bg-blue-50 text-blue-600" : ""
            }`}
          >
            Prev
          </a>
        </li>
        {total > itemsPerPage &&
          pages.map((page) => (
            <>
              {page <= maxPages ? (
                <li key={page}>
                  <a
                    href="#"
                    className={`text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 flex h-8 items-center justify-center border border-slate-300 bg-white px-3 leading-tight dark:hover:text-white ${
                      page === currentPage ? "bg-blue-50 text-blue-600" : ""
                    }`}
                    onClick={() => onPageChange(page)}
                  >
                    {page}
                  </a>
                </li>
              ) : (
                page == maxPages + 1 && (
                  <li key={page}>
                    <a
                      className={`text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 flex h-8 items-center justify-center border border-slate-300 bg-white px-3 leading-tight dark:hover:text-white ${
                        page === currentPage ? "bg-blue-50 text-blue-600" : ""
                      }`}
                    >
                      ..........
                    </a>
                  </li>
                )
              )}
            </>
          ))}

        {pages.length > maxPages && lastePages.map((page,index) => (
          index < 3 && 
          <li key={page}>
            <a
              href="#"
              className={`text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 flex h-8 items-center justify-center border border-slate-300 bg-white px-3 leading-tight dark:hover:text-white ${
                page === currentPage ? "bg-blue-50 text-blue-600" : ""
              }`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </a>
          </li>
        ))}

        <li>
          <a
            href="#"
            onClick={() => {
              if (currentPage < pageCount) onPageChange(currentPage + 1);
            }}
            className={`text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 flex h-8 items-center justify-center border border-slate-300 bg-white px-3 leading-tight dark:hover:text-white ${
              currentPage < pageCount ? "bg-blue-50 text-blue-600" : ""
            }`}
            aria-disabled={currentPage < pageCount}
          >
            Next
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default TablePagination;
