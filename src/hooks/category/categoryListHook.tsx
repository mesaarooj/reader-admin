
import { deleteAuthor, deleteCategory, getCategories, updateCategoryStatus } from '@/services';
import { removeCredential } from '@/services/authServices';
import { Category } from '@/types/interfaces/category/category';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const CategoryListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[] | []>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setCategory(null);
  };

  const getCategoryList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await getCategories(pageNum,limit,query);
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
        setCategories(resData.categories);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(resData.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:category load:',error);
      toast.success("Exception:category load:" + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updateCategoryStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(categories) && categories.length > 0 && categories.map((item:Category,index:number) => {
          if (item.id === id) {
            return { ...item, status: status };
          }
          return item;
        }) as Category[] || [];
        setCategories(newDatas);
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
      const result = await deleteCategory(id);
      const response = await result.json();
      setIsLoading(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setCategories(prevState => prevState.filter(item => item.id !== id));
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
      getCategoryList(0,itemsPerPage,'&query='+searchParam);
    }else{
      getCategoryList(currentPage,itemsPerPage,'');
    }
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,categories,isOpen,onClose,setIsOpen,
    category,setCategory,currentPage,setCurrentPage, totalPage,
    itemsPerPage, setItemsPerPage,
    searchParam,setSearchParam,deleteHandler,deleteLoader,
    statusHandler}
}

export default CategoryListHook