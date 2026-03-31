
import { deleteAuthor, getAuthors } from '@/services';
import { removeCredential } from '@/services/authServices';
import { updateAuthorStatus } from '@/services/authorService';
import { Author } from '@/types/interfaces/author/author';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
  
const AuthorListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [authors, setAuthors] = useState<Author[] | []>([]);
  const [author, setAuthor] = useState<Author | null>(null);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setAuthor(null);
  };

  const getAuthorList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await getAuthors(pageNum,limit,query);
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
        setAuthors(resData.authors);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        return;
      } else {
        toast.error(resData.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:author load:',error);
      toast.success("Exception:author load:" + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updateAuthorStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newData=response.data;
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(authors) && authors.length > 0 && authors.map((item:Author,index:number) => {
          if (item.id === id) {
            return { ...item, status: status };
          }
          return item;
        }) as Author[] || [];
        setAuthors(newDatas);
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
      const result = await deleteAuthor(id);
      const response = await result.json();
      setIsLoading(false);
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setAuthors(prevState => prevState.filter(item => item.id !== id));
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
      getAuthorList(0,itemsPerPage,'&query='+searchParam);
    }else{
      getAuthorList(currentPage,itemsPerPage,'');
    }
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading,authors,isOpen,onClose,setIsOpen,
    author,setAuthor,currentPage,setCurrentPage, totalPage,
    itemsPerPage, setItemsPerPage,
    searchParam,setSearchParam,deleteHandler,deleteLoader,
    statusHandler}
}

export default AuthorListHook