
import { deletePublisher, getPublishers, updatePublisherStatus } from '@/services';
import { removeCredential } from '@/services/authServices';
import { Publisher } from '@/types/interfaces/publisher/publisher';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const PublisherListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [publishers, setPublishers] = useState<Publisher[] | []>([]);
  const [publisher, setPublisher] = useState<Publisher | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setPublisher(null);
  };

  const getPublisherList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await getPublishers(pageNum,limit,query);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;
      console.log('resData:',resData);

      // check if the user is not authorized
      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setPublishers(resData.publishers);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(resData.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:publisher load:',error);
      toast.success("Exception:publisher load:" + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updatePublisherStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(publishers) && publishers.length > 0 && publishers.map((item:Publisher,index:number) => {
          if (item.id === id) {
            return { ...item, status: status };
          }
          return item;
        }) as Publisher[] || [];
        setPublishers(newDatas);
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
      const result = await deletePublisher(id);
      const response = await result.json();
      setIsLoading(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setPublishers(prevState => prevState.filter(item => item.id !== id));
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
      getPublisherList(0,itemsPerPage,'&query='+searchParam);
    }else{
      getPublisherList(currentPage,itemsPerPage,'');
    }
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,publishers,isOpen,onClose,setIsOpen,
    publisher,setPublisher,currentPage,setCurrentPage, totalPage,
    itemsPerPage, setItemsPerPage,
    searchParam,setSearchParam,deleteHandler,deleteLoader,
    statusHandler}
}

export default PublisherListHook