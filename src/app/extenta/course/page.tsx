"use client";
import AddButton from "@/components/Buttons/AddButton";
import DeleteButton from "@/components/Buttons/DeleteButton";
import EditButton from "@/components/Buttons/EditButton";
import ContentLoader from "@/components/ContentLoader";
import TableSearch from "@/components/FormElements/search/TableSearch";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import DeleteModal from "@/components/Modals/DeleteModal";
import CourseListHook from "@/hooks/course/courseListHook";
import {
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import React from "react";

const AuthorList = () => {
  const {
    isLoading,
    courses,
    course,
    setCourse,
    itemsPerPage,
    setItemsPerPage,
    setCurrentPage,
    searchParam,
    setSearchParam,
    totalPage,
    currentPage,
    isOpen,
    setIsOpen,
    onClose,
    deleteHandler,
    deleteLoader,
    statusHandler,
  } = CourseListHook();

  const cellStyle = {
    border: "1px solid rgba(224, 224, 224, 1)",
    padding: "8px 16px",
    lastChild: {
      borderRight: "none",
    },
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setItemsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(0);
  };

  return (
    <DefaultLayout>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 pt-5 md:flex-row">
          <h4 className="text-xl font-semibold text-black dark:text-white">
            Courses
          </h4>
          {/* add button */}
          <div className="mb-5 flex flex-wrap gap-5 xl:gap-7.5">
            <AddButton label="" url="/extenta/course/add" />
          </div>
          {/* button end */}
        </div>

        <div className="max-w-full overflow-x-auto">
          <div className="relative overflow-x-auto rounded-none shadow-md">
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <div className="flex flex-wrap items-center justify-between space-y-4 pb-4 sm:flex-row sm:space-y-0">
                {/* Assuming there are other elements that should not be pushed to the edge */}
                <div className="flex-grow">
                  {/* Place other flex items here */}
                </div>
                <TableSearch
                  searchParam={searchParam}
                  setSearchParam={setSearchParam}
                />
              </div>

              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="Books">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={cellStyle} component="th">
                        S.N.
                      </TableCell>

                      <TableCell sx={cellStyle} component="th">
                        Name
                      </TableCell>

                      <TableCell sx={cellStyle} component="th">
                        Universities
                      </TableCell>

                      <TableCell sx={cellStyle} component="th">
                        Course code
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
                    ) : courses.length > 0 ? (
                      courses.map((course, index) => (
                        <TableRow key={index}>
                          <TableCell sx={cellStyle}>{index+1}</TableCell>
                          <TableCell sx={cellStyle}>{course.name}</TableCell>
                          <TableCell sx={cellStyle}>
                            {course.universities.map((uni, index) => {
                              return (
                                <span key={index}>
                                  {uni.name} {course.universities.length==index+1?'':','}
                                </span>
                              );
                            })}
                          </TableCell>
                          <TableCell sx={cellStyle}>{course.courseCode}</TableCell>
                          <TableCell sx={cellStyle}>
                            <SwitchInput
                              label=""
                              fieldName="status"
                              defaultVal={String(course.status)}
                              handleStatus={statusHandler}
                              id={course.id}
                            />
                          </TableCell>

                          <TableCell sx={cellStyle}>
                            <div className="flex space-x-2">
                              <EditButton
                                title="Edit"
                                url={"/extenta/course/edit/" + course?.id}
                              />
                              <DeleteButton
                                title="Delete"
                                setIsOpen={setIsOpen}
                                item={course}
                                setItem={setCourse}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={20} sx={cellStyle}>
                          No data found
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
                deleteHandler={() => deleteHandler(course?.id || 0)}
                item={course}
                message={`Are you sure want to delete ${course?.name} ?`}
              />

              <div className="grid grid-cols-2">
                <div className="col-span-1 py-2"></div>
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

export default AuthorList;
