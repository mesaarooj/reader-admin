import { getUniversity } from "@/services";
import { removeCredential } from "@/services/authServices";
import { University } from "@/types/interfaces/university/university";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface UniversityUpdateHookProps {
  id: number;
}

const UniversityUpdateHook = ({ id }: UniversityUpdateHookProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [university, setUniversity] = useState<University | null>(null);
  const router = useRouter();

  const getUniversityData = async () => {
    setIsLoading(true);
    try {
      const result = await getUniversity(id);
      setIsLoading(false);
      const response = await result.json();
      console.log('response==',response);
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setUniversity(resData);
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
    getUniversityData();
  }, []);
  return {isLoading,setIsLoading,university};
};

export default UniversityUpdateHook;
