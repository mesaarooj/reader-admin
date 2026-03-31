import {
  bulkUpdateExtentaBookStatus,
  deleteExtentaBook,
  getExtentaBooks,
  updateExtentaBookStatus,
} from "@/services";
import { removeCredential } from "@/services/authServices";
import { getCourseByUniversity } from "@/services/courseService";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { ExtentaBook } from "@/types/interfaces/extentaBook/extentaBook";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface BulkBookStatus {
  id: number;
  status: boolean;
}

const ExtentaBookListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [extentaBooks, setExtentaBooks] = useState<ExtentaBook[] | []>([]);
  const [extentaBook, setExtentaBook] = useState<ExtentaBook | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenView, setIsOpenView] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());
  const [isOpenStatus, setIsOpenStatus] = useState(false);
  const [bulkBookStatus, setBulkBookStatus] = useState<BulkBookStatus[] | []>(
    [],
  );
  const [isAllChecked, setIsAllChecked] = useState(false);
  const [universitySelectedOptions, setUniversitySelectedOptions] = useState<
    FilterDropdownOption | null
  >(null);
  const [courseSelectedOptions, setCourseSelectedOptions] = useState<
    FilterDropdownOption | null
  >(null);
  const [semesterSelectedOptions, setSemesterSelectedOptions] = useState<
    FilterDropdownOption | null
  >(null);

  const [extentaSelectedOptions, setExtentaSelectedOptions] = useState<
  FilterDropdownOption | null
>(null);
 
  const router = useRouter();

  const toggleCheck = (id: number, status: boolean) => {
    setCheckedIds((prev) => {
      const newChecked = new Set(prev);
      if (newChecked.has(id)) {
        newChecked.delete(id);
      } else {
        newChecked.add(id);
      }
      return newChecked;
    });

    if (bulkBookStatus.some((item) => item.id === id)) {
      // Remove item if it exists
      setBulkBookStatus(bulkBookStatus.filter((item) => item.id !== id));
    } else {
      // Add item if it does not exist
      setBulkBookStatus([...bulkBookStatus, { id: id, status: status }]);
    }
  };

  const handleBulkStatus = async () => {
    try {
      if (bulkBookStatus.length <= 0) {
        toast.error("Please select at least one book to update status");
        return;
      }

      const result = await bulkUpdateExtentaBookStatus(bulkBookStatus);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        setCheckedIds(new Set());
        setIsAllChecked(false);
        setBulkBookStatus([]);
        toast.success(response.message);
        getExtentaBookList(
          "page=" + currentPage + "&limit=" + itemsPerPage + "&query=",
        );
        return;
      } else {
        toast.error(response.message);
        return;
      }
    } catch (error) {
      console.error("Exception:", error);
      toast.success("Exception: " + error);
    }
  };

  const statusHandler = async (id: number, status: boolean) => {
    try {
      const result = await updateExtentaBookStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(extentaBooks) && extentaBooks.length > 0 && extentaBooks.map((item:ExtentaBook,index:number) => {
          if (item.id === id) {
            return { ...item, status: status };
          }
          return item;
        }) as ExtentaBook[] || [];
        setExtentaBooks(newDatas);
        // end status update in the list
  
        return;
      } else {
        if (response.statusCode == 400) {
          const mesg = Object.values(response.message).join(" ");
          toast.error(mesg);
          return;
        } else {
          toast.error(response.message);
          return;
        }
      }
    } catch (error) {
      console.error("Exception:status handler:", error);
      toast.success("Exception:status handler: " + error);
    }
  };

  const handleCheckAll = (isChecked: boolean) => {
    setIsAllChecked(!isChecked);
    let newCheckedIds = new Set(checkedIds);
    let newBulkBookStatus = [...bulkBookStatus];

    extentaBooks.length > 0 &&
      extentaBooks.forEach((extentaBook) => {
        if (newCheckedIds.has(extentaBook.id)) {
          newCheckedIds.delete(extentaBook.id);
        } else {
          newCheckedIds.add(extentaBook.id);
        }

        // Find the index of the book in bulkBookStatus
        const index = newBulkBookStatus.findIndex(
          (item) => item.id === extentaBook.id,
        );

        if (index > -1) {
          // Remove item if it exists
          newBulkBookStatus.splice(index, 1);
        } else {
          // Add item if it does not exist
          newBulkBookStatus.push({
            id: extentaBook.id,
            status: !extentaBook.status,
          });
        }
      });

    setCheckedIds(newCheckedIds);
    setBulkBookStatus(newBulkBookStatus);
  };

  const onClose = () => {
    setIsOpen(false);
    setExtentaBook(null);
  };

  const onCloseView = () => {
    setIsOpenView(false);
    setExtentaBook(null);
  };
  
  const deleteHandler = async (id: number) => {
    setDeleteLoader(true);
    try {
      const result = await deleteExtentaBook(id);
      const response = await result.json();
      console.log("response==", response);
      setDeleteLoader(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        getExtentaBookList(
          "page=" + currentPage + "&limit=" + itemsPerPage + "&query=",
        );
        // end delete from the list
        setIsOpen(false);
        return;
      } else {
        setIsOpen(false);
        toast.error(response.message);
      }
    } catch (error) {
      setIsOpen(false);
      toast.error("Exception on book delete: " + error);
    }
  };

  const getExtentaBookList = async (filterParam: string) => {
    setIsLoading(true);
    try {
      const result = await getExtentaBooks(filterParam);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setExtentaBooks(resData.extentaBooks);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        setIsLoading(false);
        return;
      } else {
        toast.error(response.message);
        setIsLoading(false);
        return;
      }

      // Handle successful login response
    } catch (error) {
      toast.success("Exception on book load: " + error);
      setIsLoading(false);

      // Handle login errors
    }
  };

  const getCourses = async (value: string): Promise<FilterDropdownOption[]> => {
    try {
      if (value.length < 3 || universitySelectedOptions == null) {
        return [];
      }

      const result = await getCourseByUniversity(Number(universitySelectedOptions?.value), value);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions = resData.map((item: any) => ({
          value: item.id,
          label: item.name,
        }));
        return newOptions;
      } else {
        console.error(response.message);
        return [];
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception on author load: " + error);
      // Handle login errors
      return [];
    }
  };

  const clearFilter = () => {
    setIsLoading(true);
    setCurrentPage(0);
    setItemsPerPage(10);
    setUniversitySelectedOptions(null);
    setCourseSelectedOptions(null);
    setSemesterSelectedOptions(null);
    let filterParams =
      "page=" + currentPage + "&limit=" + itemsPerPage + '&query=';
    getExtentaBookList(filterParams);
    setIsLoading(false);
  };

  useEffect(() => {
    setCurrentPage(0);
    setItemsPerPage(10);
    let filterParams =
      "page=" + currentPage + "&limit=" + itemsPerPage + '&query=';
    getExtentaBookList(filterParams);
  }, []);

  useEffect(() => {
    console.log("extenta books:", extentaBooks);
  }, [extentaBooks]);

  useEffect(() => {
    getExtentaBookList(
      "page=" + currentPage + "&limit=" + itemsPerPage + '&query=',
    );
  }, [currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(0);
    setItemsPerPage(10);
    let filterParams = "page=" + currentPage + "&limit=" + itemsPerPage;
    if (universitySelectedOptions) {
      filterParams +=
        "&university=" +
        universitySelectedOptions.value;
    }
    if (courseSelectedOptions) {
      filterParams +=
        "&course=" + courseSelectedOptions.value;
    }
    if (semesterSelectedOptions) {
      filterParams +=
        "&semester=" +
        semesterSelectedOptions.value;
    }
    getExtentaBookList(filterParams);
  }, [
    universitySelectedOptions,
    courseSelectedOptions,
    semesterSelectedOptions,
  ]);

  return {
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
    isOpenView,
    onCloseView,
    setIsOpenView,
    clearFilter,
    deleteHandler,
    deleteLoader,
    toggleCheck,
    checkedIds,
    isOpenStatus,
    setIsOpenStatus,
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
    getCourses,
  };
};

export default ExtentaBookListHook;
