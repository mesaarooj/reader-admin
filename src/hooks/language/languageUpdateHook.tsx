import { getLanguage } from "@/services";
import { removeCredential } from "@/services/authServices";
import { Language } from "@/types/interfaces/language/language";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface LanguageUpdateHookProps {
  id: number;
}

const LanguageUpdateHook = ({ id }: LanguageUpdateHookProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language | null>(null);
  const router = useRouter();

  const getLanguageData = async () => {
    setIsLoading(true);
    try {
      const result = await getLanguage(id);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setLanguage(resData);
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
    getLanguageData();
  }, []);
  return {isLoading,setIsLoading,language};
};

export default LanguageUpdateHook;
