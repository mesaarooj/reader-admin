"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
} from "@mui/material";
import React, { useContext, useState } from "react";
import BookListHook from "@/hooks/book/bookListHook";
import { Book } from "@/types/interfaces/book/book";
import ContentLoader from "@/components/ContentLoader";
import ViewButton from "@/components/Buttons/ViewButton";
import ViewBookModal from "@/components/Modals/ViewBookModal";
import ClearButton from "@/components/Buttons/ClearButton";
import ImageView from "@/components/Img/ImageView";
import AddButton from "@/components/Buttons/AddButton";
import EditButton from "@/components/Buttons/EditButton";
import DeleteButton from "@/components/Buttons/DeleteButton";
import DeleteModal from "@/components/Modals/DeleteModal";
import AsyncMultiSelectFilter from "@/components/FormElements/select/AsyncMultiSelectFilter";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";

const BookList = () => {
  const {
    isLoading,
    books,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalPage,
    isOpen,
    setIsOpen,
    onClose,
    book,
    setBook,
    isOpenView,
    onCloseView,
    setIsOpenView,
    clearFilter,
    deleteHandler,
    deleteLoader,
    toggleCheck,
    checkedIds,
    handleBulkStatus,
    handleCheckAll,
    isAllChecked,
    authorSelectedOptions,
    setAuthorSelectedOptions,
    publisherSelectedOptions,
    setPublisherSelectedOptions,
    categorySelectedOptions,
    setCategorySelectedOptions,
    sourceSelectedOptions,
    setSourceSelectedOptions,
    getCategories,
    getAuthors,
    getPublishers,
    getSources,
    authorLoader,
    publisherLoader,
    categoryLoader,
    sourceLoader,
    statusHandler
  } = BookListHook();

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const handleChangePage = (event: unknown, newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setItemsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(0);
  };

  const cellStyle = {
    border: "1px solid rgba(224, 224, 224, 1)",
    padding: "8px 16px",
    lastChild: {
      borderRight: "none",
    },
  };

  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

    const textStyle = {
        whiteSpace: 'nowrap' as const,
        overflow: 'hidden' as const,
        textOverflow: 'ellipsis' as const,
        maxWidth: '150px'
    };

    const fullTextStyle = {
        whiteSpace: 'normal' as const,
        overflow: 'visible' as const
    };

    const toggleText = (index: number) => {
        if (clickedIndex === index) {
            setClickedIndex(null); // Hide the text if it's already shown and clicked again
        } else {
            setClickedIndex(index); // Show the full text
        }
    };

  return (
    <DefaultLayout>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 pt-5 md:flex-row">
          <h4 className="text-xl font-semibold text-black dark:text-white">
            Books
          </h4>

          {/* add button */}
          <div className="mb-5 flex flex-wrap gap-5 xl:gap-7.5">
            <AddButton label="" url="/bookSetting/books/add" />
          </div>
          {/* button end */}
        </div>

        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 md:flex-row">
          <div className="container mx-auto mb-2">
            <p>Filter</p>
            <div className="grid grid-cols-3 gap-2">
              <AsyncMultiSelectFilter
                label={null}
                selectedOptions={categorySelectedOptions}
                setSelectedOptions={setCategorySelectedOptions}
                getOptions={getCategories}
                isLoading={categoryLoader}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type category..."
              />

              <AsyncMultiSelectFilter
                label={null}
                selectedOptions={authorSelectedOptions}
                setSelectedOptions={setAuthorSelectedOptions}
                getOptions={getAuthors}
                isLoading={authorLoader}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type author..."
              />

              <AsyncMultiSelectFilter
                label={null}
                selectedOptions={publisherSelectedOptions}
                setSelectedOptions={setPublisherSelectedOptions}
                getOptions={getPublishers}
                isLoading={publisherLoader}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type publisher..."
              />

              <AsyncMultiSelectFilter
                label={null}
                selectedOptions={sourceSelectedOptions}
                setSelectedOptions={setSourceSelectedOptions}
                getOptions={getSources}
                isLoading={sourceLoader}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type source..."
              />

              {!categoryLoader &&
                !authorLoader &&
                !publisherLoader &&
                !sourceLoader && (
                  <div className="mt-1">
                    <ClearButton
                      label="Clear"
                      clearFilter={() => clearFilter()}
                    />
                  </div>
                )}
            </div>
          </div>
        </div>

        <div className="max-w-full overflow-x-auto">
          <div className="relative overflow-x-auto rounded-none shadow-md">
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="Books">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={cellStyle} component="th">
                        S.N.
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        All {" "}
                        <input
                          type="checkbox"
                          checked={isAllChecked}
                          onChange={() => handleCheckAll(isAllChecked)}
                          // disabled={!book.status}
                        />
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Title
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Thumbnail
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        ISBN
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Published Date
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Authors
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Publishers
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Categories
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        File Types
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Sources
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Pages
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Imprint
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Price
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Currency
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        List price
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Digital price
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Margin
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Margin %
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Created date
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Status
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {isLoading ? (
                      <TableRow>
                        <TableCell colSpan={22} sx={cellStyle}>
                          <div className="mb-5 flex items-center justify-center">
                            <ContentLoader />
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : books.length > 0 ? (
                      books.map((book, index) => (
                        <TableRow key={index}>
                          <TableCell sx={cellStyle}>{book.sn}</TableCell>
                          <TableCell sx={cellStyle}>
                            <input
                              type="checkbox"
                              checked={checkedIds.has(book.id)}
                              onChange={() =>
                                toggleCheck(book.id, !book.status || false)
                              }
                              // disabled={!book.status}
                            />
                          </TableCell>
                         
                          <TableCell sx={cellStyle} 
                          style={clickedIndex === index ? fullTextStyle : textStyle}
                          >
                            <a onClick={() => toggleText(index)} href="#">{book.title}</a>
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {book && book.thumbnail_path && (
                              <ImageView
                                srcPath={book.thumbnail_path}
                                alt={book.title}
                              />
                            )}
                          </TableCell>
                          <TableCell sx={cellStyle}>{book.isbn}</TableCell>
                          <TableCell sx={cellStyle}>
                            {book.publishedDate}
                          </TableCell>
                          <TableCell sx={cellStyle}
                          style={clickedIndex === index ? fullTextStyle : textStyle}
                          >
                            <a onClick={() => toggleText(index)} href="#">{book.authors.join(", ")}</a>
                          </TableCell>
                          <TableCell sx={cellStyle}
                          style={clickedIndex === index ? fullTextStyle : textStyle}
                          >
                            <a onClick={() => toggleText(index)} href="#">{book.publishers.join(", ")}</a>
                          </TableCell>
                          <TableCell sx={cellStyle}
                          style={clickedIndex === index ? fullTextStyle : textStyle}
                          >
                            <a onClick={() => toggleText(index)} href="#">{book.categories.join(", ")}</a>
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {book.file_types?.join(", ")}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {book.sources?.join(", ")}
                          </TableCell>
                          <TableCell sx={cellStyle}>{book.pages}</TableCell>
                          <TableCell sx={cellStyle}>{book.imprint}</TableCell>
                          <TableCell sx={cellStyle}>{book.price}</TableCell>
                          <TableCell sx={cellStyle}>
                            {book.currency?.name}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {book.list_price}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {book.digital_price}
                          </TableCell>
                          <TableCell sx={cellStyle}>{book.margin}</TableCell>
                          <TableCell sx={cellStyle}>
                            {book.margin_percent}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {book.created_at}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            <SwitchInput
                              label=""
                              fieldName="status"
                              defaultVal={String(book.status)}
                              handleStatus={statusHandler}
                              id={book.id}
                            />
                          </TableCell>
                          <TableCell sx={cellStyle}>
                          <div className="flex space-x-2 justify-center items-center">
                            <EditButton
                              title="Edit"
                              url={"/bookSetting/books/edit/" + book?.id}
                            />
                            <DeleteButton
                              title="Delete"
                              setIsOpen={setIsOpen}
                              item={book}
                              setItem={setBook}
                            />
                          </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={20} sx={cellStyle}>
                        <div className="mb-5 flex items-center justify-center">No data found</div>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <DeleteModal
                isLoading={deleteLoader}
                isOpen={isOpen}
                onClose={onClose}
                deleteHandler={() => deleteHandler(book?.id || 0)}
                item={book}
                message={`Are you sure want to delete ${book?.title} ?`}
              />

              <div className="grid grid-cols-2">
                <div className="col-span-1 py-2">
                  <button
                    className="inline-flex items-center justify-center bg-primary px-2 py-2 text-center font-medium text-white hover:bg-opacity-90 lg:px-8 xl:px-5"
                    onClick={handleBulkStatus}
                  >
                    Bulk enable/disable
                  </button>
                </div>

                <div className="col-span-1">
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50, 100]}
                    component="div"
                    count={totalPage}
                    rowsPerPage={itemsPerPage}
                    page={currentPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                  />
                </div>
              </div>
            </Paper>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default BookList;
