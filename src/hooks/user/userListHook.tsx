
import { deleteUser, userList } from '@/services';
import { removeCredential } from '@/services/authServices';
import { updateUserStatus } from '@/services/userService';
import { User } from '@/types/interfaces/user/user';
import { useRouter } from 'next/navigation';
import {use, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
  
const UserListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [users, setUsers] = useState<User[] | []>([]);
  const [user, setUser] = useState<User | null>(null);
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
    setUser(null);
  };

  const onCloseStatus = () => {
    setIsOpenStatus(false);
    setUser(null);
  };

  const getUserList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await userList(pageNum,limit,query);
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
        setUsers(resData.users);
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

  const deleteHandler = async (id: number) => {
    try {
      const result = await deleteUser(id);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // delete from the list
        setUsers(users.filter(item => item.id !== id));
        // end delete from the list

        setIsOpen(false);
        return;
      } else {
        toast.error(response.message);
        setIsOpen(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      setIsOpen(false);
    }
  };

  const statusHandler = async (id: number,status:boolean) => {
    try {
      const result = await updateUserStatus(id,status);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        const newUser=response.data;
        toast.success(response.message);

        // update status in the list
        const newUsers = Array.isArray(users) && users.length > 0 && users.map((item:User,index:number) => {
          if (item.id === id) {
            return { ...item, status: newUser.status };
          }
          return item;
        }) as User[] || [];
        setUsers(newUsers);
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
    getUserList(currentPage,itemsPerPage,searchParam);
    console.log('use effect',currentPage,itemsPerPage,searchParam);
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading, users, currentPage,setCurrentPage, totalPage,itemsPerPage, setItemsPerPage,
    startPage,endPage,searchParam,setSearchParam,deleteHandler,isOpen,onClose,setIsOpen,
    user,setUser,statusHandler,isOpenStatus,onCloseStatus,setIsOpenStatus}
}

export default UserListHook