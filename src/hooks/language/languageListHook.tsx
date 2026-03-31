
import { removeCredential } from '@/services/authServices';
import { languageList, updateLanguageStatus } from '@/services/languageService';
import { Language } from '@/types/interfaces/language/language';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const LanguageListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [languages, setLanguages] = useState<Language[] | []>([]);
  const [language, setLanguage] = useState<Language | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [startPage, setStartPage] = useState(0);
  const [endPage, setEndPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenStatus, setIsOpenStatus] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setLanguage(null);
  };

  const onCloseStatus = () => {
    setIsOpenStatus(false);
    setLanguage(null);
  };

  const getLanguageList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await languageList(pageNum,limit,query);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setLanguages(resData.languages);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        setStartPage(resData.meta.start);
        setEndPage(resData.meta.end);
        return;
      } else {
        console.log('ERROR==',response.message);
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('ERROR== catch',error);
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updateLanguageStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(languages) && languages.length > 0 && languages.map((item:Language,index:number) => {
          if (item.id === id) {
            return { ...item, status: newData.status };
          }
          return item;
        }) as Language[] || [];
        setLanguages(newDatas);
        // end status update in the list
  
        setIsOpenStatus(false);
        return;
      } else {
        toast.error(response.message);
        setIsOpenStatus(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      setIsOpenStatus(false);
    }
  };

  useEffect(() => {
    getLanguageList(currentPage,itemsPerPage,searchParam);
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,languages,isOpen,onClose,setIsOpen,
    language,setLanguage,statusHandler,isOpenStatus,onCloseStatus,setIsOpenStatus,
    currentPage,setCurrentPage, totalPage,itemsPerPage, setItemsPerPage,
    startPage,endPage,searchParam,setSearchParam}
}

export default LanguageListHook