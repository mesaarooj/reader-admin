import { getUser } from "@/services";
import { removeCredential } from "@/services/authServices";
import { User } from "@/types/interfaces/user/user";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface UserUpdateHookProps {
  id: number;
}

const UserUpdateHook = ({ id }: UserUpdateHookProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const getUserData = async () => {
    setIsLoading(true);
    try {
      const result = await getUser(id);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      if(response.statusCode==401){
        removeCredential();
        return router.push('/signin');
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        setUser(resData);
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
    getUserData();
  }, []);
  return {isLoading,setIsLoading, user};
};

export default UserUpdateHook;
