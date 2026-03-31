
import { removeCredential } from '@/services/authServices';
import { deleteSemester, getSemesters, updateSemesterStatus } from '@/services/semesterService';
import { Semester } from '@/types/interfaces/semester/semester';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import { set } from 'react-hook-form';
import toast from 'react-hot-toast';
  
const SemesterListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [semesters, setSemesters] = useState<Semester[] | []>([]);
  const [semester, setSemester] = useState<Semester | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setSemester(null);
  };

  const getSemesterList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await getSemesters(pageNum,limit,query);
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
        setSemesters(resData.semesters);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(resData.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:semester load:',error);
      toast.success("Exception:semester load:" + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      setIsLoading(true);
      const result = await updateSemesterStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(semesters) && semesters.length > 0 && semesters.map((item:Semester,index:number) => {
          if (item.id === id) {
            return { ...item, status: newData.status };
          }
          return item;
        }) as Semester[] || [];
        setSemesters(newDatas);
        // end status update in the list
        setIsLoading(false);
        return;
      } else {
        toast.error(response.message);
        setIsLoading(false);
        return;
      }
    } catch (error) {
      console.error("Exception:status handler:", error);
      toast.success("Exception:status handler: " + error);
      setIsLoading(false);
      return;
    }
  };

  const deleteHandler = async (id: number) => {
    try {
      setIsLoading(true);
      const result = await deleteSemester(id);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        // setSemesters(prevState => prevState.filter(item => item.id !== id));
        getSemesterList(0,10,'');
        // end delete from the list

        setIsOpen(false);
        setIsLoading(false);
        return;
      } else {
        toast.error(response.message);
        setIsLoading(false);
        setIsOpen(false);
      }
    } catch (error) {
      console.error("Exception:delete handler:", error);
      toast.success("Exception:delete handler: " + error);
      setIsLoading(false);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    getSemesterList(currentPage,itemsPerPage,searchParam);
  }, [currentPage,itemsPerPage,searchParam,semester]);

  return { isLoading,semesters,isOpen,onClose,setIsOpen,
    semester,setSemester,statusHandler,searchParam,
    setSearchParam,deleteHandler,totalPage,itemsPerPage,setCurrentPage,setItemsPerPage,currentPage}
}

export default SemesterListHook