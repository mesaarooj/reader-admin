import { getSemester } from "@/services";
import { removeCredential } from "@/services/authServices";
import { Semester } from "@/types/interfaces/semester/semester";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface SemesterUpdateHookProps {
  id: number;
}

const SemesterUpdateHook = ({ id }: SemesterUpdateHookProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [semester, setSemester] = useState<Semester | null>(null);
  const router = useRouter();

  const getSemesterData = async () => {
    setIsLoading(true);
    try {
      const result = await getSemester(id);
      setIsLoading(false);
      const response = await result.json();
      console.log("response===", response);
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setSemester(resData);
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
    getSemesterData();
  }, []);
  return {isLoading,setIsLoading,semester};
};

export default SemesterUpdateHook;
