
import { removeCredential } from '@/services/authServices';
import { deleteUniversity, universitiesWithPagination, updateUniversityStatus } from '@/services/universityService';
import { University } from '@/types/interfaces/university/university';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const UniversityListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [universities, setUniversities] = useState<University[] | []>([]);
  const [university, setUniversity] = useState<University | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [startPage, setStartPage] = useState(0);
  const [endPage, setEndPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenStatus, setIsOpenStatus] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setUniversity(null);
  };

  const onCloseStatus = () => {
    setIsOpenStatus(false);
    setUniversity(null);
  };

  const getUniversityList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await universitiesWithPagination(pageNum,limit,query);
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
        setUniversities(resData.universities);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        setStartPage(resData.meta.start);
        setEndPage(resData.meta.end);
        return;
      } else {
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:load universities:", error);
      toast.success("Exception:load universities: " + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updateUniversityStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(universities) && universities.length > 0 && universities.map((item:University,index:number) => {
          if (item.id === id) {
            return { ...item, status: newData.status };
          }
          return item;
        }) as University[] || [];
        setUniversities(newDatas);
        // end status update in the list
  
        setIsOpenStatus(false);
        return;
      } else {
        toast.error(response.message);
        setIsOpenStatus(false);
      }
    } catch (error) {
      console.error("Exception:status handler:", error);
      toast.success("Exception:status handler: " + error);
      setIsOpenStatus(false);
    }
  };

  const deleteHandler = async (id: number) => {
    try {
      const result = await deleteUniversity(id);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        // setUniversities(prevState => prevState.filter(item => item.id !== id));
        getUniversityList(0,10,'');
        // end delete from the list

        setIsOpen(false);
        return;
      } else {
        toast.error(response.message);
        setIsOpen(false);
      }
    } catch (error) {
      console.error("Exception:delete handler:", error);
      toast.success("Exception:delete handler: " + error);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    getUniversityList(currentPage,itemsPerPage,searchParam);
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,universities,isOpen,onClose,setIsOpen,
    university,setUniversity,statusHandler,isOpenStatus,onCloseStatus,setIsOpenStatus,
    currentPage,setCurrentPage, totalPage,itemsPerPage, setItemsPerPage,
    startPage,endPage,searchParam,setSearchParam,deleteHandler}
}

export default UniversityListHook