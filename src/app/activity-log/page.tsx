"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import React, { useContext } from "react";
import ContentLoader from "@/components/ContentLoader";
import SelectTableLimit from "@/components/FormElements/select/SelectTableLimit";
import TablePagination from "@/components/FormElements/pagination/TablePagination";
import TableSearch from "@/components/FormElements/search/TableSearch";
import UserContext from "@/context/UserContext";
import UserActivityLogHook from "@/hooks/activitiyLog/useActivityLogHook";
import type { ActivityLog } from "@/types/interfaces/activityLog/activityLog";

const ActivityLog = () => {
  const context=useContext(UserContext);
  const {isLoading, logs, currentPage,setCurrentPage,itemsPerPage, setItemsPerPage, 
    totalPage,startPage,endPage,searchParam,setSearchParam,log,setLog}=UserActivityLogHook();

  return (
    <DefaultLayout>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 pt-5 md:flex-row">
          <h4 className="text-xl font-semibold text-black dark:text-white">
            Activity Logs
          </h4>
         
        </div>

        <div className="max-w-full overflow-x-auto">
          {/* user list */}
          <div className="relative overflow-x-auto shadow-md rounded-none">
            <div className="flex-column flex flex-wrap items-center justify-between space-y-4 pb-4 sm:flex-row sm:space-y-0">
              <SelectTableLimit 
                itemsPerPage={itemsPerPage}
                setItemsPerPage={setItemsPerPage}
                setCurrentPage={setCurrentPage}
              />
              
              {/* search */}
              <TableSearch searchParam={searchParam} setSearchParam={setSearchParam} />
              
            </div>

            {/* user list */}
            <table className="text-gray-500 dark:text-gray-400 w-full border-collapse border border-slate-400 text-left text-sm rtl:text-right">
              <thead className="text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400 text-xs uppercase">
                <tr>
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    S.N.
                  </th>

                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Performed By
                  </th>
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Description
                  </th>
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Model Title
                  </th>
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Model Name
                  </th>
                  
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    IP Addess
                  </th>

                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    User Agent
                  </th>

                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Date
                  </th>

                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                
                {Array.isArray(logs) && logs.length > 0 ? (
                  logs.map((aLog: ActivityLog, index) => (
                    <tr  key={aLog.sn} className="dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 border-b bg-white">
                      <td className="border border-slate-300 px-6 py-4">
                        {aLog && aLog.sn}
                      </td>
                      <td className="border border-slate-300 px-6 py-4">
                        {aLog && aLog.PerformedBy}
                      </td>
                      <td className="border border-slate-300 px-6 py-4">
                        {aLog && aLog.description}
                      </td>
                      <td className="border border-slate-300 px-6 py-4">
                        {aLog && aLog.modelTitle}
                      </td>
                      <td className="border border-slate-300 px-6 py-4">
                        {aLog && aLog.modelName}
                      </td>

                        <td className="border border-slate-300 px-6 py-4">
                            {aLog && aLog.ip_addess}
                        </td>
                        <td className="border border-slate-300 px-6 py-4">
                            {aLog && aLog.user_agent}
                        </td>

                        <td className="border border-slate-300 px-6 py-4">
                            {aLog && aLog.date}
                        </td>

                        <td className="border border-slate-300 px-6 py-4">
                            {aLog && aLog.action}
                        </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-4 text-center border border-slate-300">
                      No data found
                    </td>
                  </tr>
                )}

                {isLoading &&
                  <tr>
                    <td colSpan={8} className="py-4 text-center border border-slate-300">
                      <div className="flex justify-center items-center">
                        <ContentLoader />
                      </div>
                    </td>
                  </tr>
                }

              </tbody>
            </table>

            <TablePagination
              startPage={startPage}
              endPage={endPage} 
              total={totalPage}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={page => setCurrentPage(page)}
            />
            {/* Edit user modal */}
          </div>
          {/* end user list */}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ActivityLog;
