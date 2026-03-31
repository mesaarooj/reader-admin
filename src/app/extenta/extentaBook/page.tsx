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
import React, { useState } from "react";
import ContentLoader from "@/components/ContentLoader";
import ClearButton from "@/components/Buttons/ClearButton";
import ImageView from "@/components/Img/ImageView";
import AddButton from "@/components/Buttons/AddButton";
import EditButton from "@/components/Buttons/EditButton";
import DeleteButton from "@/components/Buttons/DeleteButton";
import DeleteModal from "@/components/Modals/DeleteModal";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import ExtentaBookListHook from "@/hooks/extentaBook/extentaBookListHook";
import AsyncSelectFilter from "@/components/FormElements/select/AsyncSelectFilter";
import ExtentaBookCommonHook from "@/hooks/extentaBook/extentaBookCommonHook";

const BookList = () => {
  const {
    isLoading,
    extentaBooks,
    currentPage,
    setCurrentPage,
    totalPage,
    itemsPerPage,
    setItemsPerPage,
    isOpen,
    onClose,
    setIsOpen,
    extentaBook,
    setExtentaBook,
    clearFilter,
    deleteHandler,
    deleteLoader,
    toggleCheck,
    checkedIds,
    handleBulkStatus,
    bulkBookStatus,
    handleCheckAll,
    isAllChecked,
    universitySelectedOptions,
    setUniversitySelectedOptions,
    courseSelectedOptions,
    setCourseSelectedOptions,
    semesterSelectedOptions,
    setSemesterSelectedOptions,
    extentaSelectedOptions,
    setExtentaSelectedOptions,
    statusHandler,
    getCourses
  } = ExtentaBookListHook();

  const { getUniversities,getSemesters,getExtentas}=ExtentaBookCommonHook();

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
    whiteSpace: "nowrap" as const,
    overflow: "hidden" as const,
    textOverflow: "ellipsis" as const,
    maxWidth: "150px",
  };

  const fullTextStyle = {
    whiteSpace: "normal" as const,
    overflow: "visible" as const,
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
            Extenta Books
          </h4>

          {/* add button */}
          <div className="mb-5 flex flex-wrap gap-5 xl:gap-7.5">
            <AddButton label="" url="/extenta/extentaBook/add" />
          </div>
          {/* button end */}
        </div>

        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 md:flex-row">
          <div className="container mx-auto mb-2">
            <p>Filter</p>
            <div className="grid grid-cols-3 gap-2">
              <AsyncSelectFilter
                label={null}
                selectedOption={universitySelectedOptions}
                setSelectedOption={setUniversitySelectedOptions}
                getOptions={getUniversities}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type university..."
              />

              <AsyncSelectFilter
                label={null}
                selectedOption={courseSelectedOptions}
                setSelectedOption={setCourseSelectedOptions}
                getOptions={getCourses}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type course..."
              />

              <AsyncSelectFilter
                label={null}
                selectedOption={semesterSelectedOptions}
                setSelectedOption={setSemesterSelectedOptions}
                getOptions={getSemesters}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type semester..."
              />

              <AsyncSelectFilter
                label={null}
                selectedOption={extentaSelectedOptions}
                setSelectedOption={setExtentaSelectedOptions}
                getOptions={getExtentas}
                isFullWidth={true}
                errorVal={null}
                placeholder="Type extenta..."
              />

              {universitySelectedOptions || courseSelectedOptions || semesterSelectedOptions? (
                <div className="mt-1">
                  <ClearButton
                    label="Clear"
                    clearFilter={() => clearFilter()}
                  />
                </div>
              ):''}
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
                        All{" "}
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
                        University
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Course
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Semester
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Exam
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Reference
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Code
                      </TableCell>
                      <TableCell sx={cellStyle} component="th">
                        Year
                      </TableCell>
                      
                      <TableCell sx={cellStyle} component="th">
                        ISBN
                      </TableCell>
                     
                      <TableCell sx={cellStyle} component="th">
                        Created at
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
                    ) : extentaBooks.length > 0 ? (
                      extentaBooks.map((extentaBook, index) => (
                        <TableRow key={index}>
                          <TableCell sx={cellStyle}>{index + 1}</TableCell>
                          <TableCell sx={cellStyle}>
                            <input
                              type="checkbox"
                              checked={checkedIds.has(extentaBook.id)}
                              onChange={() =>
                                toggleCheck(
                                  extentaBook.id,
                                  !extentaBook.status || false,
                                )
                              }
                            />
                          </TableCell>

                          <TableCell
                            sx={cellStyle}
                            style={
                              clickedIndex === index ? fullTextStyle : textStyle
                            }
                          >
                            <a onClick={() => toggleText(index)} href="#">
                              {extentaBook.title}
                            </a>
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook && extentaBook.thumbnail_path && (
                              <ImageView
                                srcPath={extentaBook.thumbnail_path}
                                alt={extentaBook.title}
                              />
                            )}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.university?.name}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.course?.name}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.semester?.name}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.extenta?.title}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.reference}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.code}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {extentaBook.year}
                          </TableCell>
                          
                          <TableCell sx={cellStyle}>
                            {extentaBook.isbn}
                          </TableCell>
                       

                          <TableCell sx={cellStyle}>
                            {extentaBook.created_at}
                          </TableCell>

                          <TableCell sx={cellStyle}>
                            <SwitchInput
                              label=""
                              fieldName="status"
                              defaultVal={String(extentaBook.status)}
                              handleStatus={statusHandler}
                              id={extentaBook.id}
                            />
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            <div className="flex items-center justify-center space-x-2">
                              <EditButton
                                title="Edit"
                                url={
                                  "/extenta/extentaBook/edit/" + extentaBook?.id
                                }
                              />
                              <DeleteButton
                                title="Delete"
                                setIsOpen={setIsOpen}
                                item={extentaBook}
                                setItem={setExtentaBook}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={20} sx={cellStyle}>
                          <div className="mb-5 flex items-center justify-center">
                            No data found
                          </div>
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
                deleteHandler={() => deleteHandler(extentaBook?.id || 0)}
                item={extentaBook}
                message={`Are you sure want to delete ${extentaBook?.title} ?`}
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
