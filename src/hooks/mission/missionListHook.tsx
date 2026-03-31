
import { deleteMission,getMissions, updateMissionStatus } from '@/services';
import { removeCredential } from '@/services/authServices';
import { Mission } from '@/types/interfaces/mission/mission';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const MissionListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [missions, setMissions] = useState<Mission[] | []>([]);
  const [mission, setMission] = useState<Mission | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setMission(null);
  };

  const getMissionList = async (filterParams:string) => {
    setIsLoading(true);
    try {
      const result = await getMissions(filterParams);
      const response = await result.json();
      const resData = response.data;
      console.log('response===',resData);

      // check if the user is not authorized
      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setMissions(resData.missions);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(resData.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:mission load:',error);
      toast.success("Exception:mission load:" + error);
      // Handle login errors
    }
  };

  const statusHandler = async (key: string,status:boolean) => {
    try {
      const result = await updateMissionStatus(key,status);
      const response = await result.json();
      console.log('status res==',response);
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(missions) && missions.length > 0 && missions.map((item:Mission,index:number) => {
          if (item.uniqueKey === key) {
            return { ...item, status: status };
          }
          return item;
        }) as Mission[] || [];
        setMissions(newDatas);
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

  const deleteHandler = async (key: string) => {
    try {
      setIsLoading(true);
      const result = await deleteMission(key);
      const response = await result.json();
      setIsLoading(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setMissions(prevState => prevState.filter(item => item.uniqueKey !== key));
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
      getMissionList('page=0'+'&limit='+itemsPerPage+'&query='+searchParam);
    }else{
        getMissionList('page=0'+currentPage+'&limit='+itemsPerPage);
    }
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,missions,isOpen,onClose,setIsOpen,
    mission,setMission,currentPage,setCurrentPage, totalPage,
    itemsPerPage, setItemsPerPage,
    searchParam,setSearchParam,deleteHandler,deleteLoader,
    statusHandler}
}

export default MissionListHook