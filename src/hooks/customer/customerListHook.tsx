
import { customerList, customerStatusUpdate} from '@/services';
import { removeCredential } from '@/services/authServices';
import { Customer } from '@/types/interfaces/customer/customer';
import { useRouter } from 'next/navigation';
import {useEffect, useState } from 'react'
import toast from 'react-hot-toast';
  
const CustomerListHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [customers, setCustomers] = useState<Customer[] | []>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [startPage, setStartPage] = useState(0);
  const [endPage, setEndPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [searchParam, setSearchParam] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenView, setIsOpenView] = useState(false);
  const router = useRouter();

  const onClose = () => {
    setIsOpen(false);
    setCustomer(null);
  };

  const onCloseView = () => {
    setIsOpenView(false);
    setCustomer(null);
  };

  const statusHandler = async(id:number,status: boolean) => {
    try {
      const result = await customerStatusUpdate(status,id);
      const response = await result.json();
      if (result.status == 200 || result.status == 201) {
        toast.success(response.message);

        // update status in the list
        const newDatas = Array.isArray(customers) && customers.length > 0 && customers.map((item:Customer,index:number) => {
          if (item.id === id) {
            return { ...item, status: status };
          }
          return item;
        }) as Customer[] || [];
        setCustomers(newDatas);
        // end status update in the list
        setIsLoading(false);
        return;
      } else {
        if (response.statusCode == 400) {
          const mesg = Object.values(response.message).join(" ");
          toast.error(mesg);
          setIsLoading(false);
          return;
        } else {
          toast.error(response.message);
          setIsLoading(false);
          return;
        }
      }
    } catch (error) {
      console.error("Exception:status handler:", error);
      toast.success("Exception:status handler: " + error);
      setIsLoading(false);
    }
  }

  const getCustomerList = async (filterParam:string='') => {
    setIsLoading(true);
    try {
      const result = await customerList(filterParam);
      const response = await result.json();
      const resData = response.data;
      // check if the user is not authorized
      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setCustomers(resData.customers);
        setCurrentPage(parseInt(resData.meta.page));
        setTotalPage(resData.meta.total);
        setStartPage(resData.meta.start);
        setEndPage(resData.meta.end);
        setIsLoading(false);
        return;
      } else {
        toast.error(response.message);
        setIsLoading(false);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception: customer load:", error);
      toast.success("Exception: customer load: " + error);
      setIsLoading(false);
      // Handle login errors
    }
  };

  const clearFilter = () => {
    setCurrentPage(0);
    setSearchParam('');
  }

  useEffect(() => {
    
    getCustomerList(
      '?page='+currentPage
      +'&limit='+itemsPerPage
      +'&query='+searchParam
    );
  }, [currentPage,itemsPerPage,searchParam]);


  return { isLoading, customers, currentPage,setCurrentPage, totalPage,itemsPerPage, 
    setItemsPerPage,startPage,endPage,searchParam,setSearchParam,isOpen,onClose,setIsOpen,
    customer,setCustomers,setCustomer,isOpenView,onCloseView,setIsOpenView,clearFilter,statusHandler}
}

export default CustomerListHook