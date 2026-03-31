import { activeLanguageList } from "@/services";
import { removeCredential } from "@/services/authServices";
import { getEmailTemplate } from "@/services/emailTemplateService";
import { EmailTemplate } from "@/types/interfaces/emailTemplate/emailTemplate";
import { Language } from "@/types/interfaces/language/language";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface EmailTemplateUpdateHookProps {
  id: string;
}

const EmailTemplateUpdateHook = ({ id }: EmailTemplateUpdateHookProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [templates, setTemplates] = useState<EmailTemplate[] | []>([]);
  const [activeLang, setActiveLang] = useState<Language[] | []>([]);
  const [activeTab, setActiveTab] = useState("en");
  const router = useRouter();

  const getActiveLanguageList = async () => {
    setIsLoading(true);
    try {
      const result = await activeLanguageList();
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        console.log('res language list==',resData);
        setIsLoading(false);
        setActiveLang(resData);
        return;
      } else {
        console.log("ERROR==", response.message);
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.log("ERROR== catch", error);
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      // Handle login errors
    }
  };

  const getEmailTemplateData = async () => {
    setIsLoading(true);
    try {
      const result = await getEmailTemplate(id);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        console.log("resData==", resData);

        setIsLoading(false);
        setTemplates(resData.templates);
      } else {
        toast.error(response.message);
      }

      // Handle successful login response
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.success("Error submitting form: " + error);
      // Handle login errors
    }
  };

  useEffect(() => {
    getEmailTemplateData();
    getActiveLanguageList();
  }, []);
  return {isLoading,setIsLoading, templates, activeLang, activeTab, setActiveTab,id};
};

export default EmailTemplateUpdateHook;
