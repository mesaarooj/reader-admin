
import { removeCredential } from '@/services/authServices';
import { emailTemplateList, statusUpdateEmailTemplate } from '@/services/emailTemplateService';
import { EmailTemplate } from '@/types/interfaces/emailTemplate/emailTemplate';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
  
const EmailTemplateHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [templates, setTemplates] = useState<EmailTemplate[] | []>([]);
  const [template, setTemplate] = useState<EmailTemplate | null>(null);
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
    setTemplate(null);
  };

  const onCloseStatus = () => {
    setIsOpenStatus(false);
    setTemplate(null);
  };

  const getTemplateList = async (pageNum:number,limit:number,query:string) => {
    setIsLoading(true);
    try {
      const result = await emailTemplateList(pageNum,limit,query);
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
        setTemplates(resData.templates);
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
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      // Handle login errors
    }
  };

  const statusHandler = async (id:string,status:boolean) => {
    try {
      console.log('statusHandler==',id,status);
      const result = await statusUpdateEmailTemplate(id,status);
      const response = await result.json();
      console.log('response==',response);
      if (result.status == 200 || result.status == 201) {
        const newTemplate=response.data;
        toast.success(response.message);

        // update status in the list
        const newTempplates = Array.isArray(templates) && templates.length > 0 && templates.map((item:EmailTemplate,index:number) => {
          if (item.uniqueKey === id) {
            return { ...item, status: newTemplate.status };
          }
          return item;
        }) as EmailTemplate[] || [];
        setTemplates(newTempplates);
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
    getTemplateList(currentPage,itemsPerPage,searchParam);
  }, [currentPage,itemsPerPage,searchParam]);

  return { isLoading, templates, currentPage,setCurrentPage, totalPage,itemsPerPage, setItemsPerPage,
    startPage,endPage,searchParam,setSearchParam,isOpen,onClose,setIsOpen,
    template,setTemplate,statusHandler,isOpenStatus,onCloseStatus,setIsOpenStatus}
}

export default EmailTemplateHook