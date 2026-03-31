
import { deleteExtenta, getExtentas, updateAuthorStatus, updateExtentaStatus } from '@/services';
import { removeCredential } from '@/services/authServices';
import { Exam } from '@/types/interfaces/exam/exam';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const ExamListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [exams, setExams] = useState<Exam[] | []>([]);
  const [exam, setExam] = useState<Exam | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setExam(null);
  };

  const getExamList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await getExtentas(pageNum,limit,query);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setExams(resData.extentas);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        setIsLoading(false);
        return;
      } else {
        toast.error(resData.message);
        setIsLoading(false);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:author load:',error);
      toast.success("Exception:author load:" + error);
      setIsLoading(false);
      return;

      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updateExtentaStatus(id,status);
      const response = await result.json();
      console.log('response:',response);
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(exams) && exams.length > 0 && exams.map((item:Exam,index:number) => {
          if (item.id === id) {
            return { ...item, status: newData.status };
          }
          return item;
        }) as Exam[] || [];
        setExams(newDatas);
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

  const deleteHandler = async (id: number) => {
    try {
      setIsLoading(true);
      const result = await deleteExtenta(id);
      const response = await result.json();
      setIsLoading(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        // setExams(prevState => prevState.filter(item => item.id !== id));
        getExamList(currentPage,itemsPerPage,'');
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
    if(searchParam!='' && searchParam!=null){
      getExamList(0,itemsPerPage,'&query='+searchParam);
    }else{
      getExamList(currentPage,itemsPerPage,'');
    }
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,exams,isOpen,onClose,setIsOpen,
    exam,setExam,currentPage,setCurrentPage, totalPage,
    itemsPerPage, setItemsPerPage,
    searchParam,setSearchParam,deleteHandler,deleteLoader,
    statusHandler}
}

export default ExamListHook