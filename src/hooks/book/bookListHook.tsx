import {
  getAuthorList,
  getCategoryList,
  getPublisherList,
  getSourceList,
} from "@/services";
import { removeCredential } from "@/services/authServices";
import { bookList, deleteBook, statusUpdateBook } from "@/services/bookService";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { Book } from "@/types/interfaces/book/book";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface BulkBookStatus {
  id: number;
  status: boolean;
}

const BookListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [books, setBooks] = useState<Book[] | []>([]);
  const [book, setBook] = useState<Book | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenView, setIsOpenView] = useState(false);
  const [categoryList, setCategoryList] = useState<FilterDropdownOption[] | []>([]);
  const [authorList, setAuthorList] = useState<FilterDropdownOption[] | []>([]);
  const [publisherList, setPublisherList] = useState<
    FilterDropdownOption[] | []
  >([]);
  const [sourceList, setSourceList] = useState<FilterDropdownOption[] | []>([]);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());
  const [isOpenStatus, setIsOpenStatus] = useState(false);
  const [bulkBookStatus, setBulkBookStatus] = useState<BulkBookStatus[] | []>(
    [],
  );
  const [isAllChecked, setIsAllChecked] = useState(false);
  const [authorSelectedOptions, setAuthorSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [publisherSelectedOptions, setPublisherSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [categorySelectedOptions, setCategorySelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [sourceSelectedOptions, setSourceSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [authorLoader, setAuthorLoader] = useState(false);
  const [publisherLoader, setPublisherLoader] = useState(false);
  const [categoryLoader, setCategoryLoader] = useState(false);
  const [sourceLoader, setSourceLoader] = useState(false);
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

      const result = await statusUpdateBook(bulkBookStatus);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        setCheckedIds(new Set());
        setIsAllChecked(false);
        setBulkBookStatus([]);
        toast.success(response.message);
        getBookList();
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
      const result = await statusUpdateBook([{ id: id, status: status }]);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);
        getBookList();
        return;
      } else {
        toast.error(response.message);
        return;
      }
    } catch (error) {
      console.error("Exception:", error);
      toast.success("Exception: " + error);
    }
  }

  const handleCheckAll = (isChecked: boolean) => {
    setIsAllChecked(!isChecked);
    let newCheckedIds = new Set(checkedIds);
    let newBulkBookStatus = [...bulkBookStatus];

    books.length > 0 &&
      books.forEach((book) => {
        if (newCheckedIds.has(book.id)) {
          newCheckedIds.delete(book.id);
        } else {
          newCheckedIds.add(book.id);
        }

        // Find the index of the book in bulkBookStatus
        const index = newBulkBookStatus.findIndex(
          (item) => item.id === book.id,
        );

        if (index > -1) {
          // Remove item if it exists
          newBulkBookStatus.splice(index, 1);
        } else {
          // Add item if it does not exist
          newBulkBookStatus.push({ id: book.id, status: !book.status });
        }
      });

    setCheckedIds(newCheckedIds);
    setBulkBookStatus(newBulkBookStatus);
  };

  const onClose = () => {
    setIsOpen(false);
    setBook(null);
  };

  const onCloseView = () => {
    setIsOpenView(false);
    setBook(null);
  };

  const getCategories = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getCategoryList(value);
      const response = await result.json();
      const resData = response.data;
      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions= resData.map((item: any) => ({ value: item.id,label: item.name }));
        return newOptions;
      } else {
        console.error("response.message==", response.message);
        return[];
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception on category load: " + error);
      return [];
      // Handle login errors
    }
  };

  const getAuthors = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getAuthorList(value);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions= resData.map((item: any) => ({ value: item.id,label: item.name }));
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

  const getPublishers = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getPublisherList(value);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions= resData.map((item: any) => ({ value: item.id,label: item.name }));
        return newOptions;
      } else {
        console.error(response.message);
        return [];
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception on publisher load: " + error);
      return [];
    }
  };

  const getSources = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getSourceList(value);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions= resData.map((item: any) => ({ value: item.id,label: item.name }));
        return newOptions;
      } else {
        console.error(response.message);
        return [];
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception on publisher source: " + error);
      // Handle login errors
      return [];
    }
  };

  const deleteHandler = async (id: number) => {
    setDeleteLoader(true);
    try {
      const result = await deleteBook(id);
      const response = await result.json();
      setDeleteLoader(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setBooks(books.filter((item) => item.id !== id));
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

  const getBookList = async (filterParam: string = "") => {
    setIsLoading(true);
    try {
      const result = await bookList(filterParam);
      const response = await result.json();
      const resData = response.data;
      setIsLoading(false);

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setBooks(resData.books);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      toast.success("Exception on book load: " + error);

      // Handle login errors
    }
  };

  const clearFilter = () => {
    setIsLoading(true);
    setCurrentPage(0);
    setCategorySelectedOptions([]);
    setAuthorSelectedOptions([]);
    setPublisherSelectedOptions([]);
    setSourceSelectedOptions([]);
    setIsLoading(false);
  };

  useEffect(() => {
    setCurrentPage(0);
    setItemsPerPage(10);
    let filterParams = "page=" + currentPage + "&limit=" + itemsPerPage;
    getBookList(filterParams);
  }, []);

  useEffect(() => {
    let filterParams ="page=" + currentPage + "&limit=" + itemsPerPage;
    getBookList(filterParams);
  }, [currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(0);
    setItemsPerPage(10);
    let filterParams = "page=" + currentPage + "&limit=" + itemsPerPage;
    if (categorySelectedOptions.length > 0) {
      filterParams += "&categories=" + categorySelectedOptions.map((item) => item.value).join(",");
    }
    if (authorSelectedOptions.length > 0) {
      filterParams += "&authors=" + authorSelectedOptions.map((item) => item.value).join(",");
    }
    if (publisherSelectedOptions.length > 0) {
      filterParams += "&publishers=" + publisherSelectedOptions.map((item) => item.value).join(",");
    }
    if (sourceSelectedOptions.length > 0) {
      filterParams += "&sources=" + sourceSelectedOptions.map((item) => item.value).join(",");
    }
    getBookList(filterParams);
  }, [categorySelectedOptions, authorSelectedOptions, publisherSelectedOptions, sourceSelectedOptions]);

  useEffect(() => {
    console.log("books==",books);
  }, []);

  return {
    isLoading,
    books,
    currentPage,
    setCurrentPage,
    totalPage,
    itemsPerPage,
    setItemsPerPage,
    isOpen,
    onClose,
    setIsOpen,
    book,
    setBook,
    isOpenView,
    onCloseView,
    setIsOpenView,
    categoryList,
    authorList,
    publisherList,
    sourceList,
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
  };
};

export default BookListHook;
