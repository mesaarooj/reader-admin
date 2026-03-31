
import { getAuthorList, getCategoryList, getCurrencyList, getPublisherList, storeAuthor, storeCategory, storePublisher } from "@/services";
import { removeCredential } from "@/services/authServices";
import { getBook } from "@/services/bookService";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { BookAdd } from "@/types/interfaces/book/bookAdd";
import { Currency } from "@/types/interfaces/currency/currency";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const defaultValues: BookAdd = {
  title: "",
  file: null,
  thumbnail: null,
  thumbnail_path:'',
  isbn: "",
  publishedDate: "",
  authorIds: [],
  publisherIds: [],
  categoryIds: [],
  fileType: "",
  price: null,
  list_price: null,
  digital_price: null,
  margin: null,
  margin_percent: null,
  currency: "",
  pages: null,
  imprint: "",
  status: true,
};

const BookEditHook = (id: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCurrency, setSelectedCurrency] =useState<FilterDropdownOption | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [book, setBook] = useState<BookAdd | null>(null);
  const [currencyList, setCurrencyList] = useState<FilterDropdownOption[] | []>([]);
  const [authorSelectedOptions, setAuthorSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [publisherSelectedOptions, setPublisherSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [categorySelectedOptions, setCategorySelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [authorLoader, setAuthorLoader] = useState(false);
  const [publisherLoader, setPublisherLoader] = useState(false);
  const [categoryLoader, setCategoryLoader] = useState(false);
  const [initialValues, setInitialValues] = useState<BookAdd>(defaultValues);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const router = useRouter();

  const createCategory=async (value:string):Promise<FilterDropdownOption> => {
    setCategoryLoader(true);
    try {
      const result = await storeCategory({name:value,status:true});
      const response = await result.json();
      const resData = response.data;
      setCategoryLoader(false);
      if (result.status == 200 || result.status == 201) {
        const newOption = { label: resData?.name, value: resData?.id };
        toast.success(response.message);
        return newOption;
      } else {
        toast.error(response.message);
        return {} as FilterDropdownOption;
      }
    } catch (error) {
      console.error("Exception:Category create:", error);
      toast.success("Exception:Category create: " + error);
      return {} as FilterDropdownOption;
    }
  }

  const getCategories = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getCategoryList(value);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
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

    } catch (error) {
      console.error("Exception:Categories load:", error);
      return [];
    }
  };

  const createAuthor=async (value:string):Promise<FilterDropdownOption> => {
    setAuthorLoader(true);
    try {
      const result = await storeAuthor({name:value,status:true});
      const response = await result.json();
      const resData = response.data;
      
      setAuthorLoader(false);
  
      if (result.status == 200 || result.status == 201) {
        const newOption = { label: resData?.name, value: resData?.id };
        toast.success(response.message);
        return newOption;
      } else {
        toast.error(response.message);
        return {} as FilterDropdownOption;
      }
    } catch (error) {
      console.error("Exception:Author create:", error);
      toast.success("Exception:Author create: " + error);
      return {} as FilterDropdownOption;
    }
  }

  const getAuthors = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getAuthorList(value);
      const response = await result.json();
      const resData = response.data;
      setAuthorLoader(false);

      if(response.statusCode==401){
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

    } catch (error) {
      console.error("Exception:Author load:", error);
      return [];
    }
  }

  const createPublisher=async (value:string):Promise<FilterDropdownOption> => {
    setPublisherLoader(true);
    try {
      const result = await storePublisher({name:value,status:true});
      const response = await result.json();
      const resData = response.data;

      setPublisherLoader(false);
  
      if (result.status == 200 || result.status == 201) {
        const newOption = { label: resData?.name, value: resData?.id };
        toast.success(response.message);
        return newOption;
      } else {
        toast.error(response.message);
        return {} as FilterDropdownOption;
      }
    } catch (error) {
      console.error("Exception:Publisher create:", error);
      toast.error("Exception:Publisher create: " + error);
      return {} as FilterDropdownOption;
    }
  }

  const getPublishers = async (value:string):Promise<FilterDropdownOption[]> => {
    try {
      if(value.length<3){
        return [];
      }
      const result = await getPublisherList(value);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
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
      console.error("Exception:publisher load:", error);
      return [];
    }
  }

  const getCurrencies = async (value:string) => {
    try {
      const result = await getCurrencyList(value);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        const currencyOptions = resData.map((currency:Currency) => {
          return {label: currency.name,value: currency.id};
        });
        setCurrencyList(currencyOptions);
        return;
      } else {
        toast.error(response.message);
        return;
      }

    } catch (error) {
      console.error("Exception:Currency load:", error);
    }
  }

  const fetchBook = async (id: number) => {
    setIsLoading(true);
    try {
      const result = await getBook(id);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;
      console.log("resData book response===", response);

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setBook(resData);
        setInitialValues(resData);

        if (resData.authors && resData.authors.length > 0) {
          const newOptions = resData.authors.map((item: any) => ({
            value: item.id,
            label: item.name,
          }));
          setAuthorSelectedOptions(newOptions);
          // setFieldValue("authorIds", newOptions.map((item:Author) => item.id));
        }
        if (resData.publishers && resData.publishers.length > 0) {
          const newOptions = resData.publishers.map((item: any) => ({
            value: item.id,
            label: item.name,
          }));
          setPublisherSelectedOptions(newOptions);
          // setFieldValue("publisherIds", newOptions.map((item:Publisher) => item.id));
        }
        if (resData.categories && resData.categories.length > 0) {
          const newOptions = resData.categories.map((item: any) => ({
            value: item.id,
            label: item.name,
          }));
          setCategorySelectedOptions(newOptions);
        }

        if (resData.currency_data) {
          setSelectedCurrency({
            value: resData.currency_data.id,
            label: resData.currency_data.name,
          });
        }
        return;
      } else {
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception: book fetch:", error);
      toast.success("Exception: book fetch: " + error);
      // Handle login errors
    }
  };

  useEffect(() => {
    getCurrencies("");
    fetchBook(parseInt(id));
  }, []);

  return {
    coverUrl,
    setCoverUrl,
    book,
    selectedCurrency,
    setSelectedCurrency,
    authorSelectedOptions,
    setAuthorSelectedOptions,
    publisherSelectedOptions,
    setPublisherSelectedOptions,
    categorySelectedOptions,
    setCategorySelectedOptions,
    isLoading,
    setIsLoading,
    initialValues,
    createCategory,
    getCategories,
    createAuthor,
    getAuthors,
    createPublisher,
    getPublishers,
    currencyList,
    authorLoader,
    publisherLoader,
    categoryLoader,
    uploadedFile,
    setUploadedFile
  };
};

export default BookEditHook;
