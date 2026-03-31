"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import React, { useContext } from "react";
import AddButton from "@/components/Buttons/AddButton";
import ContentLoader from "@/components/ContentLoader";
import EditButton from "@/components/Buttons/EditButton";
import StatusButton from "@/components/Buttons/StatusButton";
import StatusModal from "@/components/Modals/StatusModal";
import UserContext from "@/context/UserContext";
import LanguageListHook from "@/hooks/language/languageListHook";
import { Language } from "@/types/interfaces/language/language";
import SelectTableLimit from "@/components/FormElements/select/SelectTableLimit";
import TableSearch from "@/components/FormElements/search/TableSearch";
import TablePagination from "@/components/FormElements/pagination/TablePagination";

const LanguageList = () => {
  const {isLoading,languages,language,setLanguage,statusHandler,isOpenStatus,
    onCloseStatus,setIsOpenStatus,itemsPerPage,setItemsPerPage,setCurrentPage,
    searchParam,setSearchParam,startPage,endPage,totalPage,currentPage}=LanguageListHook();

  return (
    <DefaultLayout>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
        <div className="flex-column mb-5 flex flex-wrap items-center justify-between border-b border-slate-300 pt-5 md:flex-row">
          <h4 className="text-xl font-semibold text-black dark:text-white">
            Languages
          </h4>
          {/* add button */}
          <div className="mb-5 flex flex-wrap gap-5 xl:gap-7.5">
            <AddButton label="" url="/language/add" />
          </div>
          {/* button end */}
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
                    Name
                  </th>
                
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Code
                  </th>
                
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Status
                  </th>
                  <th scope="col" className="border border-slate-300 px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(languages) && languages.length > 0 ? (
                  languages.map((lang: Language, index) => (
                    <tr  key={lang.id} className="dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 border-b bg-white">
                      <td className="border border-slate-300 px-6 py-4">
                        {index + 1}
                      </td>
                      <td className="border border-slate-300 px-6 py-4">
                        {lang && lang.name}
                      </td>
                     
                      <td className="border border-slate-300 px-6 py-4">
                        {lang && lang.code}
                      </td>
                    
                      <td className="border border-slate-300 px-6 py-4">
                        <StatusButton title="Status" setIsOpen={setIsOpenStatus} item={lang} setItem={setLanguage} />
                      </td>
                      <td className="border border-slate-300 px-2 py-4">
                        <div className="flex space-x-2 justify-center items-center">
                            <EditButton title="Edit" url={"/language/edit/"+lang?.id} />
                        </div>
                        
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-4 text-center border border-slate-300">
                      No data found
                    </td>
                  </tr>
                )}
                
                {
                  isLoading &&  
                  <tr>
                    <td colSpan={7} className="py-4 text-center border border-slate-300">
                      <div className="flex justify-center items-center">
                        <ContentLoader />
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
                <StatusModal 
                isOpen={isOpenStatus} 
                onClose={onCloseStatus} 
                statusHandler={()=>statusHandler(language?.id || 0,!language?.status)} 
                item={language}
                message={`Are you sure want to ${language?.status===true?'deactivate':'activate'} ?`}  
                />

              <TablePagination
                startPage={startPage}
                endPage={endPage} 
                total={totalPage}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                onPageChange={page => setCurrentPage(page)}
              />

          </div>
          {/* end user list */}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default LanguageList;
