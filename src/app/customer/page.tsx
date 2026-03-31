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
import CustomerListHook from "@/hooks/customer/customerListHook";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import TableSearch from "@/components/FormElements/search/TableSearch";

const CustomerList = () => {
  const {
    isLoading,
    customers,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalPage,
    statusHandler,
    searchParam,
    setSearchParam
  } = CustomerListHook();

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setItemsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(1);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const cellStyle = {
    border: "1px solid rgba(224, 224, 224, 1)",
    padding: "8px 16px",
    lastChild: {
      borderRight: "none",
    },
  };

  return (
    <DefaultLayout>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 pt-5 md:flex-row">
          <h4 className="text-xl font-semibold text-black dark:text-white">
            Customers
          </h4>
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
                          SN
                        </TableCell>
                        <TableCell sx={cellStyle} component="th">
                          Full name
                        </TableCell>
                        <TableCell sx={cellStyle} component="th">
                          Email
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
                          Registration method
                        </TableCell>
                        <TableCell sx={cellStyle} component="th">
                          Registration date
                        </TableCell>
                        
                        <TableCell sx={cellStyle} component="th">
                          Status
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {isLoading ? (
                         <TableRow>
                         <TableCell colSpan={8} sx={cellStyle}>
                         <div className="mb-5 flex items-center justify-center"><ContentLoader /></div>
                         </TableCell>
                       </TableRow>
                      ):
                      customers.length > 0 ?(
                        customers.map((customer, index) => (
                        <TableRow key={index}>
                          <TableCell sx={cellStyle}>{customer.sn}</TableCell>
                          <TableCell sx={cellStyle}>{customer.full_name}</TableCell>
                          <TableCell sx={cellStyle}>{customer.email}</TableCell>
                          <TableCell sx={cellStyle}>
                            {customer.university}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {customer.course}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {customer.semester}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {customer.registration_method}
                          </TableCell>
                          <TableCell sx={cellStyle}>
                            {customer.registration_date}
                          </TableCell>
                    
                          <TableCell sx={cellStyle}>
                            <SwitchInput
                              label=""
                              fieldName="status"
                              defaultVal={String(customer.status)}
                              handleStatus={statusHandler}
                              id={customer.id}
                            />
                           
                          </TableCell>
                        </TableRow>
                      ))):(
                        !isLoading && <TableRow>
                          <TableCell colSpan={8} sx={cellStyle}>
                          <div className="mb-5 flex items-center justify-center">Data are not available</div>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
          
              </TableContainer>

              <TablePagination
                rowsPerPageOptions={[5, 10, 25, 50, 100]}
                component="div"
                count={totalPage}
                rowsPerPage={itemsPerPage}
                page={currentPage}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </Paper>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default CustomerList;
