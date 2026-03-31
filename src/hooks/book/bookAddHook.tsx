
import { getAuthorList, getCategoryList, getCurrencyList, getPublisherList } from '@/services';
import { removeCredential } from '@/services/authServices';
import { storeAuthor } from '@/services/authorService';
import { storeCategory } from '@/services/categoryService';
import { storePublisher } from '@/services/publisherService';
import { FilterDropdownOption } from '@/types/interfaces/Filter/filterDropdownOption';
import { Currency } from '@/types/interfaces/currency/currency';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
  
const BookAddHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [categoryList, setCategoryList] = useState<FilterDropdownOption[] | []>([]);
  const [authorList, setAuthorList] = useState<FilterDropdownOption[] | []>([]);
  const [publisher, setPublisher] = useState<string[] | []>([]);
  const [publisherList, setPublisherList] = useState<FilterDropdownOption[] | []>([]);
  const [currencyList, setCurrencyList] = useState<FilterDropdownOption[] | []>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [coverUrl,setCoverUrl]=useState<string | null>(null);
  const [title,setTitle]=useState<string | null>(null);
  const [author,setAUthor]=useState<string | null>(null);
  const [totalPageNumber,setTotalPageNumber]=useState<number | null>(null);
  const [onFileUpload]=useState<File | null>(null);
  const [authorSelectedOptions, setAuthorSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [publisherSelectedOptions, setPublisherSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [categorySelectedOptions, setCategorySelectedOptions] = useState<FilterDropdownOption[]>([]);
  const [authorLoader, setAuthorLoader] = useState(false);
  const [publisherLoader, setPublisherLoader] = useState(false);
  const [categoryLoader, setCategoryLoader] = useState(false);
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
        // setPublisherSelectedOptions([...publisherSelectedOptions, newOption]);
        // setPublisherList([...publisherList, newOption]);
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
        console.log('publisher options===',newOptions);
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

  useEffect(() => {
    getCurrencies('');
  }, []);

  return {isLoading,setIsLoading,categoryList,setCategoryList,authorList,
    setAuthorList,publisherList,setPublisherList,
    publisher,setPublisher,uploadedFile,setUploadedFile,coverUrl,setCoverUrl,
    title,setTitle,author,setAUthor,totalPageNumber,setTotalPageNumber,onFileUpload,
    authorSelectedOptions,setAuthorSelectedOptions,createAuthor,getAuthors,
    publisherSelectedOptions,setPublisherSelectedOptions,createPublisher,getPublishers,
    categorySelectedOptions,setCategorySelectedOptions,createCategory,getCategories,
    currencyList,setCurrencyList,authorLoader,setAuthorLoader,publisherLoader,
    setPublisherLoader,categoryLoader,setCategoryLoader
  };
}

export default BookAddHook