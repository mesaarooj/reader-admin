
import { activityLogList } from '@/services/activityLogService';
import { removeCredential } from '@/services/authServices';
import { ActivityLog } from '@/types/interfaces/activityLog/activityLog';
import { useRouter } from 'next/navigation';
import { use, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
  
const UserActivityLogHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [logs, setLogs] = useState<ActivityLog[] | []>([]);
  const [log, setLog] = useState<ActivityLog | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [startPage, setStartPage] = useState(0);
  const [endPage, setEndPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const router = useRouter();

  const getActivityLogList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await activityLogList(pageNum,limit,query);
      const response = await result.json();
      const meta=response.meta;
      const activityLogs=response.activityLogs;
    

      // check if the user is not authorized
      if(response.statusCode==401){
        setIsLoading(false);
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setLogs(activityLogs);
        setCurrentPage(parseInt(meta.page));
        setTotalPage(meta.total);
        setStartPage(meta.start);
        setEndPage(meta.end);
        return;
      } else {
        setIsLoading(false);
        console.log('ERROR==',response.message);
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      setIsLoading(false);
      console.log('ERROR== catch',error);
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      // Handle login errors
    }
  };

  useEffect(() => {
    console.log('isLoading in use effect==',isLoading);
  },[isLoading])
  useEffect(() => {
    getActivityLogList(currentPage,itemsPerPage,searchParam);
    console.log('currentPage==',currentPage);
    console.log('is loading==',isLoading);
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading, logs, currentPage,setCurrentPage, totalPage,itemsPerPage, setItemsPerPage,
    startPage,endPage,searchParam,setSearchParam,log,setLog}
}

export default UserActivityLogHook